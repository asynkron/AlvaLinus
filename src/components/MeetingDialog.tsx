import { X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import type { MeetingField, SiteMeeting } from "../types/site";
import { Button } from "./ui/button";
import "./MeetingDialog.css";

const emptyValues: Record<MeetingField, string> = { name: "", email: "", phone: "", date: "", time: "", message: "" };
const fields = [
  { key: "name", type: "text", autoComplete: "name" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "phone", type: "tel", autoComplete: "tel" },
  { key: "date", type: "date" },
  { key: "time", type: "time" },
  { key: "message", type: "textarea" },
] as const;

type Draft = { readonly href: string; readonly text: string };
type Props = {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly content: SiteMeeting;
  readonly recipient: string;
  readonly openDraft?: (href: string) => void;
};

function openEmailDraft(href: string) {
  location.href = href;
}

export function MeetingDialog({ open, onClose, content, recipient, openDraft = openEmailDraft }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const attempted = useRef(false);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<MeetingField, string>>>({});
  const [draft, setDraft] = useState<Draft | null>(null);
  const [handoffAttempted, setHandoffAttempted] = useState(false);
  const [handoffFailed, setHandoffFailed] = useState(false);
  const invalidFields = fields.filter(({ key }) => errors[key]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      nameRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function launch(prepared: Draft) {
    setHandoffAttempted(true);
    setHandoffFailed(false);
    try {
      openDraft(prepared.href);
    } catch {
      setHandoffFailed(true);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    prepare(event.currentTarget, true);
  }

  function prepare(form: HTMLFormElement, openEmail: boolean) {
    if (attempted.current) return;
    const nextErrors: Partial<Record<MeetingField, string>> = {};
    for (const { key } of fields) {
      const control = form.elements.namedItem(key);
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) continue;
      if (key !== "phone" && values[key].trim() === "") {
        nextErrors[key] = content.fields[key].requiredMessage;
      } else if (!control.validity.valid) {
        nextErrors[key] = content.fields[key].invalidMessage ?? content.fields[key].requiredMessage;
      }
    }
    setErrors(nextErrors);
    const firstInvalid = fields.find(({ key }) => nextErrors[key]);
    if (firstInvalid) {
      const control = form.elements.namedItem(firstInvalid.key);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    const body = [
      "Mötesförfrågan – önskad tid behöver bekräftas.",
      "",
      ...fields.map(({ key }) => `${content.fields[key].label}: ${values[key].trim() || "Ej angivet"}`),
    ].join("\n");
    const prepared = {
      href: `mailto:${recipient}?subject=${encodeURIComponent(content.subject)}&body=${encodeURIComponent(body)}`,
      text: `Till: ${recipient}\nÄmne: ${content.subject}\n\n${body}`,
    };
    attempted.current = true;
    setDraft(prepared);
    if (openEmail) launch(prepared);
  }

  return (
    <dialog
      ref={dialogRef}
      id="meeting-dialog"
      className="meeting-dialog"
      aria-labelledby="meeting-title"
      aria-modal="true"
      aria-describedby="meeting-intro meeting-delivery"
      onCancel={(event) => {
        event.preventDefault();
        dialogRef.current?.close();
      }}
      onClose={onClose}
    >
      <div className="meeting-heading">
        <h2 id="meeting-title">{content.title}</h2>
        <button type="button" className="meeting-close" aria-label={content.closeLabel} onClick={() => dialogRef.current?.close()}>
          <X aria-hidden="true" size={24} />
        </button>
      </div>
      <p id="meeting-intro">{content.intro}</p>
      <p id="meeting-delivery">{content.delivery.replace("{recipient}", recipient)}</p>
      <form aria-label={content.title} noValidate onSubmit={submit}>
        {invalidFields.length > 0 ? (
          <div role="alert" className="meeting-error meeting-error-summary">
            <p>{content.errorSummary}</p>
            <ul>
              {invalidFields.map(({ key }) => (
                <li key={key}>
                  <a href={`#meeting-${key}`} onClick={(event) => {
                    event.preventDefault();
                    dialogRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#meeting-${key}`)?.focus();
                  }}>{errors[key]}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="meeting-fields">
          {fields.map((field) => {
            const { key } = field;
            const error = errors[key];
            const shared = {
              id: `meeting-${key}`,
              name: key,
              required: key !== "phone",
              value: values[key],
              "aria-invalid": error ? true : undefined,
              "aria-describedby": error ? `meeting-${key}-error` : undefined,
              onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const value = event.target.value;
                attempted.current = false;
                setDraft(null);
                setHandoffAttempted(false);
                setHandoffFailed(false);
                setValues((current) => ({ ...current, [key]: value }));
                setErrors((current) => ({ ...current, [key]: undefined }));
              },
            };
            return (
              <div key={key} className={`meeting-field${key === "message" ? " meeting-wide" : ""}`}>
                <label htmlFor={shared.id}>{content.fields[key].label}</label>
                {field.type === "textarea" ? <textarea {...shared} rows={4} /> : (
                  <input
                    {...shared}
                    ref={key === "name" ? nameRef : undefined}
                    type={field.type}
                    autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
                    pattern={key === "email" ? "[^\\s@]+@[^\\s@]+\\.[^\\s@]+" : undefined}
                  />
                )}
                {error ? <span id={`meeting-${key}-error`} className="meeting-error">{error}</span> : null}
              </div>
            );
          })}
        </div>
        <div className="meeting-actions">
          <Button type="submit" className="meeting-submit" disabled={draft !== null}>{content.submitLabel}</Button>
          <Button type="button" variant="outline" className="meeting-submit" disabled={draft !== null} onClick={(event) => {
            const form = event.currentTarget.form;
            if (form) prepare(form, false);
          }}>{content.prepareLabel}</Button>
        </div>
        {draft ? (
          <section className="meeting-recovery" aria-label={content.draftLabel}>
            <p role={handoffFailed ? "alert" : "status"} className={handoffFailed ? "meeting-error" : undefined}>
              {handoffFailed ? content.handoffError : content.prepared}
            </p>
            <Button type="button" variant="outline" className="meeting-submit" onClick={() => launch(draft)}>{handoffAttempted ? content.retryLabel : content.submitLabel}</Button>
            <div className="meeting-field">
              <label htmlFor="meeting-draft">{content.draftLabel}</label>
              <p id="meeting-draft-help">{content.draftHelp}</p>
              <textarea id="meeting-draft" aria-describedby="meeting-draft-help" readOnly rows={12} value={draft.text} />
            </div>
            <p>{content.conditionalThanks}</p>
          </section>
        ) : null}
      </form>
    </dialog>
  );
}
