import { ArrowRight } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { Button } from "../components/ui/button";
import { siteContent } from "../data/siteContent";
import type { SiteInquiry } from "../types/site";
import "./InquiryPage.css";

const inquiry: SiteInquiry = siteContent.inquiry;

const inquiryDefaults = {
  company: "",
  person: "",
  email: "",
  phone: "",
  org: "",
  work: "",
  rate: "",
  duration: "",
  description: "",
};

export type InquiryValues = typeof inquiryDefaults;
export type InquiryFieldKey = keyof InquiryValues;

export const inquiryFieldOrder: readonly InquiryFieldKey[] = [
  "company",
  "person",
  "email",
  "phone",
  "org",
  "work",
  "rate",
  "duration",
  "description",
];

export const inquiryEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type InquiryErrors = Partial<Record<InquiryFieldKey, string>>;

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const messages = inquiry.validation;

  if (values.company.trim() === "") {
    errors.company = messages.companyRequired;
  }

  if (values.person.trim() === "") {
    errors.person = messages.personRequired;
  }

  if (values.email.trim() === "") {
    errors.email = messages.emailRequired;
  } else if (!inquiryEmailPattern.test(values.email.trim())) {
    errors.email = messages.emailInvalid;
  }

  if (values.work.trim() === "") {
    errors.work = messages.workRequired;
  }

  if (values.rate.trim() === "") {
    errors.rate = messages.rateRequired;
  } else if (!Number.isFinite(Number(values.rate))) {
    errors.rate = messages.rateNotAmount;
  } else if (Number(values.rate) < 0) {
    errors.rate = messages.rateNegative;
  }

  if (values.duration.trim() === "") {
    errors.duration = messages.durationRequired;
  }

  if (values.description.trim() === "") {
    errors.description = messages.descriptionRequired;
  }

  return errors;
}

function composeInquiryDraft(
  values: InquiryValues,
  rateBasis: string = "",
  recipient: string = siteContent.contact.form.recipientEmail,
) {
  const mail = inquiry.mail;
  const orDash = (value: string) => (value.trim() === "" ? mail.emptyValue : value.trim());
  const rateWithBasis = values.rate.trim() + (rateBasis === "" ? "" : mail.rateBasisTemplate.replace("{basis}", rateBasis));
  const filled: Record<InquiryFieldKey, string> = {
    company: values.company.trim(),
    person: values.person.trim(),
    email: values.email.trim(),
    phone: orDash(values.phone),
    org: orDash(values.org),
    work: values.work.trim(),
    rate: rateWithBasis,
    duration: values.duration.trim(),
    description: values.description.trim(),
  };
  const body = mail.bodyTemplate.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in filled ? filled[key as InquiryFieldKey] : placeholder,
  );

  return {
    href: `mailto:${recipient}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(body)}`,
    text: inquiry.draft.textTemplate
      .replace("{recipient}", recipient)
      .replace("{subject}", mail.subject)
      .replace("{body}", () => body),
  };
}

type InquiryFieldSpec = {
  readonly key: InquiryFieldKey;
  readonly optional?: boolean;
  readonly type?: "email" | "tel" | "number";
  readonly autoComplete?: string;
  readonly inputMode?: "decimal";
  readonly min?: string;
  readonly step?: string;
  readonly rows?: number;
};

const inquiryFields: Record<InquiryFieldKey, InquiryFieldSpec> = {
  company: { key: "company", autoComplete: "organization" },
  person: { key: "person", autoComplete: "name" },
  email: { key: "email", type: "email", autoComplete: "email" },
  phone: { key: "phone", optional: true, type: "tel", autoComplete: "tel" },
  org: { key: "org", optional: true },
  work: { key: "work" },
  rate: { key: "rate", type: "number", inputMode: "decimal", min: "0", step: "any" },
  duration: { key: "duration" },
  description: { key: "description", rows: 6 },
};

const inquiryPairFields: readonly InquiryFieldKey[] = ["person", "email", "phone", "org"];

type InquiryPageProps = {
  readonly openDraft?: (href: string) => void;
};

function openDefaultMailDraft(href: string) {
  location.href = href;
}

export function InquiryPage({ openDraft = openDefaultMailDraft }: InquiryPageProps) {
  const [values, setValues] = useState<InquiryValues>(inquiryDefaults);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [rateBasis, setRateBasis] = useState("");
  const [draft, setDraft] = useState<(ReturnType<typeof composeInquiryDraft> & {
    emailStatus: "prepared" | "requested" | "failed";
  }) | null>(null);
  const recipient = siteContent.contact.form.recipientEmail;

  function updateValue(key: InquiryFieldKey, event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const value = event.target.value;
    setDraft(null);
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) {
        return current;
      }

      const remaining = { ...current };
      delete remaining[key];
      return remaining;
    });
  }

  function launchDraft(prepared: ReturnType<typeof composeInquiryDraft>) {
    try {
      openDraft(prepared.href);
      setDraft({ ...prepared, emailStatus: "requested" });
    } catch {
      setDraft({ ...prepared, emailStatus: "failed" });
    }
  }

  function prepareDraft(emailRequested: boolean) {
    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    setDraft(null);

    const firstInvalid = inquiryFieldOrder.find((key) => key in nextErrors);

    if (firstInvalid !== undefined) {
      document.getElementById(`inquiry-${firstInvalid}`)?.focus();
      return;
    }

    const prepared = composeInquiryDraft(values, rateBasis);
    if (emailRequested) {
      launchDraft(prepared);
    } else {
      setDraft({ ...prepared, emailStatus: "prepared" });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    prepareDraft(true);
  }

  function renderField(field: InquiryFieldSpec) {
    const fieldText = inquiry.fields[field.key];
    const error = errors[field.key];
    const describedBy = [
      fieldText.hint ? `inquiry-${field.key}-hint` : "",
      error ? `inquiry-${field.key}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");
    const shared = {
      id: `inquiry-${field.key}`,
      name: field.key,
      required: !field.optional,
      placeholder: fieldText.placeholder,
      value: values[field.key],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => updateValue(field.key, event),
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy === "" ? undefined : describedBy,
      className: error ? "inquiry-invalid" : undefined,
    };

    return (
      <div className="inquiry-field" key={field.key}>
        <label htmlFor={`inquiry-${field.key}`}>
          {fieldText.label}
          {field.optional ? <small> {inquiry.optionalMark}</small> : null}
        </label>
        {field.rows !== undefined ? (
          <textarea {...shared} rows={field.rows} />
        ) : (
          <input
            {...shared}
            type={field.type}
            autoComplete={field.autoComplete}
            inputMode={field.inputMode}
            min={field.min}
            step={field.step}
          />
        )}
        {fieldText.hint ? (
          <small id={`inquiry-${field.key}-hint`} className="inquiry-hint">
            {fieldText.hint}
          </small>
        ) : null}
        {error ? (
          <span id={`inquiry-${field.key}-error`} className="inquiry-error">
            {error}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <>
      <section className="inquiry-intro">
        <img
          className="inquiry-hero-image"
          src={siteContent.routes.find((route) => route.kind === "inquiry")?.heroPhotoAssetPath}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
        <div className="inquiry-wrap">
          <nav aria-label={siteContent.chrome.breadcrumb.ariaLabel} className="inquiry-crumb">
            <a href="/">{siteContent.chrome.breadcrumb.homeLabel}</a>
            <span className="inquiry-crumb-separator" aria-hidden="true">
              /
            </span>
            <span>{inquiry.breadcrumbLabel}</span>
          </nav>
          <h1>{inquiry.heading}</h1>
          <p>{inquiry.intro}</p>
        </div>
      </section>
      <div className="inquiry-wrap inquiry-layout">
        <section aria-labelledby="inquiry-form-heading">
          <h2 id="inquiry-form-heading">{inquiry.formHeading}</h2>
          <p className="inquiry-form-note">{inquiry.formNote}</p>
          <form aria-label={inquiry.formAriaLabel} noValidate onSubmit={handleSubmit}>
            {Object.keys(errors).length > 0 ? (
              <div role="alert" className="inquiry-alert">
                <p>{inquiry.errorSummary}</p>
                <ul>
                  {inquiryFieldOrder.map((key) => errors[key] ? (
                    <li key={key}>
                      <a
                        href={`#inquiry-${key}`}
                        onClick={(event) => {
                          event.preventDefault();
                          document.getElementById(`inquiry-${key}`)?.focus();
                        }}
                      >
                        {errors[key]}
                      </a>
                    </li>
                  ) : null)}
                </ul>
              </div>
            ) : null}
            {renderField(inquiryFields.company)}
            <div className="inquiry-fields">
              {inquiryPairFields.map((key) => renderField(inquiryFields[key]))}
            </div>
            {renderField(inquiryFields.work)}
            {renderField(inquiryFields.rate)}
            <div className="inquiry-field">
              <label htmlFor="inquiry-rate-basis">
                {inquiry.rateBasis.label}
                <small> {inquiry.optionalMark}</small>
              </label>
              <select
                id="inquiry-rate-basis"
                aria-describedby="inquiry-rate-hint"
                value={rateBasis}
                onChange={(event: ChangeEvent<HTMLSelectElement>) => {
                  setDraft(null);
                  setRateBasis(event.target.value);
                }}
              >
                <option value="">{inquiry.rateBasis.emptyOption}</option>
                {inquiry.rateBasis.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            {renderField(inquiryFields.duration)}
            {renderField(inquiryFields.description)}
            <div className="inquiry-actions">
              <div>
                <Button type="submit" className="inquiry-send">
                  {inquiry.submitLabel}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
                <p className="inquiry-help">{inquiry.mailHelpTemplate.replace("{recipient}", recipient)}</p>
              </div>
              <Button type="button" variant="outline" className="inquiry-send" onClick={() => prepareDraft(false)}>
                {inquiry.draft.prepareLabel}
              </Button>
            </div>
            {draft ? (
              <>
                <div
                  role={draft.emailStatus === "failed" ? "alert" : "status"}
                  className={draft.emailStatus === "failed" ? "inquiry-alert" : "inquiry-confirmation"}
                >
                  <p>{draft.emailStatus === "failed"
                    ? inquiry.openFailureMessage
                    : draft.emailStatus === "requested"
                      ? inquiry.confirmationTemplate.replace("{recipient}", recipient)
                      : inquiry.draft.preparedMessage}</p>
                  {draft.emailStatus !== "prepared" ? (
                    <p>
                      {inquiry.reopenPrompt}{" "}
                      <a href={draft.href} onClick={(event) => {
                        event.preventDefault();
                        launchDraft(draft);
                      }}>{inquiry.reopenLinkLabel}</a>.
                    </p>
                  ) : null}
                </div>
                <div className="inquiry-field">
                  <label htmlFor="inquiry-draft">{inquiry.draft.label}</label>
                  <small id="inquiry-draft-help" className="inquiry-hint">{inquiry.draft.help}</small>
                  <textarea
                    id="inquiry-draft"
                    aria-describedby="inquiry-draft-help"
                    readOnly
                    rows={16}
                    value={draft.text}
                  />
                </div>
              </>
            ) : null}
          </form>
        </section>
        <aside className="inquiry-side" aria-label={inquiry.asideAriaLabel}>
          <h2>{inquiry.asideHeading}</h2>
          <p>{inquiry.asideSummary}</p>
          <ul>
            {inquiry.asideItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
