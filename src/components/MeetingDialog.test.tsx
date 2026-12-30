import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { siteContent } from "../data/siteContent";
import { SiteHomePage } from "../pages/SiteHomePage";
import { MeetingDialog } from "./MeetingDialog";

const text = siteContent.meeting;
const dialogMethods = {
  showModal: Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, "showModal"),
  close: Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, "close"),
};

beforeEach(() => {
  // Model only the browser dialog API's open/close events. Do not simulate
  // focus containment or claim that JSDOM proves native top-layer behavior.
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value: function (this: HTMLDialogElement) { this.setAttribute("open", ""); } },
    close: { configurable: true, value: function (this: HTMLDialogElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    } },
  });
});

afterEach(() => {
  for (const [method, descriptor] of Object.entries(dialogMethods)) {
    if (descriptor) Object.defineProperty(HTMLDialogElement.prototype, method, descriptor);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, method);
  }
  vi.unstubAllGlobals();
});

const validEntries = [
  ["Namn", "Anna & Åke"],
  ["E-post", "anna@example.se"],
  ["Telefon (valfritt)", "070-123 45 67"],
  ["Önskat datum", "2027-01-15"],
  ["Önskad tid", "10:30"],
  ["Vad har du tänkt?", "Dränering & stenläggning?\nÅterkom gärna med förslag!"],
] as const;

function renderMeeting(openDraft = vi.fn<(href: string) => void>()) {
  render(<MeetingDialog open onClose={vi.fn()} content={text} recipient="linus.svardd@outlook.com" openDraft={openDraft} />);
  return openDraft;
}

function fillValid(includePhone = true) {
  for (const [label, value] of validEntries) {
    if (label === "Telefon (valfritt)" && !includePhone) continue;
    fireEvent.change(screen.getByLabelText(label, { exact: true }), { target: { value } });
  }
}

function submit() {
  fireEvent.submit(screen.getByRole("form", { name: "Boka möte" }));
}

function prepareCopy() {
  fireEvent.click(screen.getByRole("button", { name: "Förbered mötesförfrågan att kopiera" }));
}

const preparationActions = [{ mode: "email", prepare: submit }, { mode: "manual", prepare: prepareCopy }];

describe("Meeting request", () => {
  it.each(preparationActions)("blocks blank, whitespace-only and malformed email values, labels errors and focuses the first invalid field via $mode", ({ prepare }) => {
    const openDraft = renderMeeting();
    prepare();
    expect(screen.getByLabelText("Namn", { exact: true })).toHaveFocus();
    for (const label of ["Namn", "E-post", "Önskat datum", "Önskad tid", "Vad har du tänkt?"]) {
      expect(screen.getByLabelText(label, { exact: true })).toBeRequired();
      expect(screen.getByLabelText(label, { exact: true })).toHaveAttribute("aria-invalid", "true");
    }
    expect(screen.getByLabelText("Telefon (valfritt)")).not.toBeRequired();
    fillValid();
    fireEvent.change(screen.getByLabelText("Namn", { exact: true }), { target: { value: "   " } });
    prepare();
    expect(screen.getByLabelText("Namn", { exact: true })).toHaveAccessibleDescription("Ange ditt namn.");
    fireEvent.change(screen.getByLabelText("Namn", { exact: true }), { target: { value: "Anna" } });
    fireEvent.change(screen.getByLabelText("E-post", { exact: true }), { target: { value: "fel-adress" } });
    prepare();
    expect(screen.getByLabelText("E-post", { exact: true })).toHaveFocus();
    expect(screen.getByLabelText("E-post", { exact: true })).toHaveAccessibleDescription("Ange en giltig e-postadress, till exempel namn@foretag.se.");
    expect(openDraft).not.toHaveBeenCalled();
    expect(screen.queryByLabelText("Mötesförfrågan att kopiera")).not.toBeInTheDocument();
  });

  it.each(preparationActions)("navigates current summary errors by keyboard and clears edited entries via $mode", async ({ prepare }) => {
    const user = userEvent.setup();
    const openDraft = renderMeeting();
    prepare();
    const summary = screen.getByRole("alert");
    expect(summary).toHaveTextContent(text.errorSummary);
    const expected = [
      ["Namn", "Ange ditt namn."],
      ["E-post", "Ange din e-postadress."],
      ["Önskat datum", "Välj önskat datum."],
      ["Önskad tid", "Välj önskad tid."],
      ["Vad har du tänkt?", "Berätta vad du har tänkt."],
    ] as const;
    expect(within(summary).getAllByRole("link").map(link => link.textContent)).toEqual(expected.map(([, error]) => error));
    // First-invalid focus remains on Namn; Shift+Tab reaches the final summary link.
    for (const [, error] of [...expected].reverse()) {
      await user.tab({ shift: true });
      expect(within(summary).getByRole("link", { name: error })).toHaveFocus();
    }
    for (const [label, error] of expected) {
      const link = within(summary).getByRole("link", { name: error });
      link.focus();
      await user.keyboard("{Enter}");
      expect(screen.getByLabelText(label, { exact: true })).toHaveFocus();
      expect(screen.getByLabelText(label, { exact: true })).toHaveAccessibleDescription(error);
    }
    fireEvent.change(screen.getByLabelText("Namn", { exact: true }), { target: { value: "Anna" } });
    expect(within(summary).queryByRole("link", { name: "Ange ditt namn." })).not.toBeInTheDocument();
    expect(screen.queryByText("Ange ditt namn.")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Namn", { exact: true })).not.toHaveAttribute("aria-invalid");
    await user.click(within(summary).getByRole("link", { name: "Berätta vad du har tänkt." }));
    expect(screen.getByLabelText("Vad har du tänkt?", { exact: true })).toHaveFocus();
    expect(screen.getByRole("dialog", { name: "Boka möte" })).toBeInTheDocument();
    expect(screen.queryByLabelText("Mötesförfrågan att kopiera")).not.toBeInTheDocument();
    expect(openDraft).not.toHaveBeenCalled();
  });

  it.each(preparationActions)("prepares one complete addressed email, provides identical selectable recovery and never claims delivery via $mode", ({ prepare }) => {
    const openDraft = renderMeeting();
    fillValid();
    prepare();
    prepareCopy();
    submit();
    const body = [
      "Mötesförfrågan – önskad tid behöver bekräftas.",
      "",
      "Namn: Anna & Åke",
      "E-post: anna@example.se",
      "Telefon (valfritt): 070-123 45 67",
      "Önskat datum: 2027-01-15",
      "Önskad tid: 10:30",
      "Vad har du tänkt?: Dränering & stenläggning?\nÅterkom gärna med förslag!",
    ].join("\n");
    if (prepare === submit) {
      expect(openDraft).toHaveBeenCalledTimes(1);
      const url = new URL(openDraft.mock.calls[0]![0]);
      expect(url.protocol).toBe("mailto:");
      expect(url.pathname).toBe("linus.svardd@outlook.com");
      expect(url.searchParams.get("subject")).toBe("Mötesförfrågan via webbplatsen");
      expect(url.searchParams.get("body")).toBe(body);
    } else {
      expect(openDraft).not.toHaveBeenCalled();
    }
    const recovery = screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" });
    expect(recovery).toHaveValue(`Till: linus.svardd@outlook.com\nÄmne: Mötesförfrågan via webbplatsen\n\n${body}`);
    expect(recovery).toHaveAttribute("readonly");
    expect(recovery).not.toBeDisabled();
    expect(recovery).toHaveAccessibleDescription(/Markera och kopiera hela texten.*Använd mottagaren och ämnet som anges och skicka själv/);
    recovery.focus();
    (recovery as HTMLTextAreaElement).select();
    expect(recovery).toHaveFocus();
    expect((recovery as HTMLTextAreaElement).selectionStart).toBe(0);
    expect((recovery as HTMLTextAreaElement).selectionEnd).toBe((recovery as HTMLTextAreaElement).value.length);
    expect(screen.getByRole("status")).toHaveTextContent("inget har skickats av webbplatsen");
    expect(screen.getByText(/När du själv har skickat mejlet gäller vår hälsning/)).toHaveTextContent("Tack! Vi kontaktar dig inom 24 timmar!");
    expect(screen.getByText(/Detta är ingen bekräftelse/)).toHaveTextContent("Vi återkommer för att bekräfta önskad tid.");
    expect(screen.getByRole("button", { name: "Förbered mötesförfrågan att kopiera" })).toBeDisabled();
    expect(within(screen.getByRole("form", { name: "Boka möte" })).getAllByRole("button", { name: "Öppna e-postutkast" })[0]).toBeDisabled();
    if (prepare === prepareCopy) {
      fireEvent.click(within(screen.getByRole("region", { name: "Mötesförfrågan att kopiera" })).getByRole("button", { name: "Öppna e-postutkast" }));
      expect(openDraft).toHaveBeenCalledTimes(1);
      expect(new URL(openDraft.mock.calls[0]![0]).searchParams.get("body")).toBe(body);
      expect(screen.getByRole("button", { name: "Försök öppna e-postutkastet igen" })).toBeEnabled();
    }
  });

  it("keeps input and recovery on opening failure, allows optional phone to be empty and offers explicit retry", () => {
    const openDraft = vi.fn<(href: string) => void>().mockImplementationOnce(() => { throw new Error("No handler"); });
    renderMeeting(openDraft);
    fillValid(false);
    submit();
    expect(screen.getByRole("alert")).toHaveTextContent("E-postutkastet kunde inte öppnas");
    for (const [label, value] of validEntries) {
      expect(screen.getByLabelText(label, { exact: true })).toHaveValue(label === "Telefon (valfritt)" ? "" : value);
    }
    expect((screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" }) as HTMLTextAreaElement).value).toContain("Telefon (valfritt): Ej angivet");
    submit();
    expect(openDraft).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Försök öppna e-postutkastet igen" }));
    expect(openDraft).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Skicka det själv");
  });

  it.each([
    ["Namn", "Nytt namn"],
    ["E-post", "ny@example.se"],
    ["Telefon (valfritt)", "070-999 88 77"],
    ["Önskat datum", "2027-02-20"],
    ["Önskad tid", "14:45"],
    ["Vad har du tänkt?", "Nytt projekt"],
  ])("discards prepared feedback and recovery on editing %s, requiring explicit fresh preparation", (label, value) => {
    const openDraft = renderMeeting(vi.fn<(href: string) => void>(() => { throw new Error("No handler"); }));
    fillValid();
    submit();
    const field = screen.getByLabelText(label, { exact: true });
    const original = (field as HTMLInputElement | HTMLTextAreaElement).value;
    fireEvent.change(field, { target: { value } });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Mötesförfrågan att kopiera")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Försök öppna e-postutkastet igen" })).not.toBeInTheDocument();
    expect(openDraft).toHaveBeenCalledTimes(1);
    prepareCopy();
    expect((screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" }) as HTMLTextAreaElement).value).toContain(`${label}: ${value}`);
    fireEvent.change(field, { target: { value: original } });
    expect(screen.queryByLabelText("Mötesförfrågan att kopiera")).not.toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Förbered mötesförfrågan att kopiera" })).toBeEnabled();
    expect(openDraft).toHaveBeenCalledTimes(1);
    prepareCopy();
    expect((screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" }) as HTMLTextAreaElement).value).toContain(`${label}: ${original}`);
    submit();
    expect(openDraft).toHaveBeenCalledTimes(1);
    fireEvent.change(field, { target: { value } });
    submit();
    expect(openDraft).toHaveBeenCalledTimes(2);
    expect(new URL(openDraft.mock.calls[1]![0]).searchParams.get("body")).toContain(`${label}: ${value}`);
  });

  it("retains manually prepared input and draft across close and reopen without launching email", () => {
    const openDraft = vi.fn<(href: string) => void>();
    const props = { onClose: vi.fn(), content: text, recipient: "linus.svardd@outlook.com", openDraft };
    const { rerender } = render(<MeetingDialog {...props} open />);
    fillValid();
    prepareCopy();
    const prepared = (screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" }) as HTMLTextAreaElement).value;
    rerender(<MeetingDialog {...props} open={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    rerender(<MeetingDialog {...props} open />);
    expect(screen.getByLabelText("Namn", { exact: true })).toHaveFocus();
    for (const [label, value] of validEntries) expect(screen.getByLabelText(label, { exact: true })).toHaveValue(value);
    expect(screen.getByRole("textbox", { name: "Mötesförfrågan att kopiera" })).toHaveValue(prepared);
    prepareCopy();
    submit();
    expect(openDraft).not.toHaveBeenCalled();
  });

  it.each([true, false])("opens from the %s desktop breakpoint, handles native Escape cancellation and restores visible navigation focus", async desktop => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: desktop })));
    const user = userEvent.setup();
    render(<SiteHomePage />);
    const toggle = screen.getByRole("button", { name: siteContent.chrome.menuOpenLabel });
    const desktopTrigger = within(screen.getByRole("navigation", { name: siteContent.chrome.navAriaLabel })).getByRole("button", { name: "Boka möte" });
    let trigger = desktopTrigger;
    if (!desktop) {
      await user.click(toggle);
      trigger = within(screen.getByRole("navigation", { name: siteContent.chrome.mobileNavAriaLabel })).getByRole("button", { name: "Boka möte" });
    }
    trigger.focus();
    await user.keyboard("{Enter}");
    const dialog = screen.getByRole("dialog", { name: "Boka möte" });
    expect(dialog).toHaveAccessibleDescription(/Vi återkommer för att bekräfta tiden/);
    expect(within(dialog).getByLabelText("Namn", { exact: true })).toHaveFocus();
    await user.tab();
    expect(within(dialog).getByLabelText("E-post", { exact: true })).toHaveFocus();
    await user.keyboard("anna@example.se");
    await user.tab({ shift: true });
    expect(within(dialog).getByLabelText("Namn", { exact: true })).toHaveFocus();
    if (!desktop) expect(screen.queryByRole("navigation", { name: siteContent.chrome.mobileNavAriaLabel })).not.toBeInTheDocument();
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(desktop ? desktopTrigger : toggle).toHaveFocus();
    // Reopening through navigation and the visible close control also works.
    if (!desktop) await user.click(toggle);
    await user.click(within(screen.getByRole("navigation", { name: desktop ? siteContent.chrome.navAriaLabel : siteContent.chrome.mobileNavAriaLabel })).getByRole("button", { name: "Boka möte" }));
    await user.click(screen.getByRole("button", { name: "Stäng mötesförfrågan" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(desktop ? desktopTrigger : toggle).toHaveFocus();
  });
});
