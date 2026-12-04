import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/shared/components/Button";
import { ApiError } from "@/shared/api/client";
import { submitContactRequest } from "@/shared/api/contactRequests";
import { useLanguage } from "@/shared/i18n/LanguageContext";

type Status = "idle" | "sending" | "sent" | "failed" | "tooMany";
type FieldError = "needOne" | "email" | "phone" | null;

interface Country {
  iso: string;
  dial: string;
  name: { az: string; ru: string; en: string };
}

/** Azerbaijan first, as the default, then the countries a visitor here is most likely to be
 *  calling from. */
const COUNTRIES: Country[] = [
  { iso: "AZ", dial: "994", name: { az: "Azərbaycan", ru: "Азербайджан", en: "Azerbaijan" } },
  { iso: "TR", dial: "90", name: { az: "Türkiyə", ru: "Турция", en: "Türkiye" } },
  { iso: "GE", dial: "995", name: { az: "Gürcüstan", ru: "Грузия", en: "Georgia" } },
  { iso: "RU", dial: "7", name: { az: "Rusiya", ru: "Россия", en: "Russia" } },
  { iso: "KZ", dial: "7", name: { az: "Qazaxıstan", ru: "Казахстан", en: "Kazakhstan" } },
  { iso: "UZ", dial: "998", name: { az: "Özbəkistan", ru: "Узбекистан", en: "Uzbekistan" } },
  { iso: "UA", dial: "380", name: { az: "Ukrayna", ru: "Украина", en: "Ukraine" } },
  { iso: "IR", dial: "98", name: { az: "İran", ru: "Иран", en: "Iran" } },
  { iso: "AE", dial: "971", name: { az: "BƏƏ", ru: "ОАЭ", en: "UAE" } },
  { iso: "GB", dial: "44", name: { az: "Böyük Britaniya", ru: "Великобритания", en: "United Kingdom" } },
  { iso: "DE", dial: "49", name: { az: "Almaniya", ru: "Германия", en: "Germany" } },
  { iso: "US", dial: "1", name: { az: "ABŞ / Kanada", ru: "США / Канада", en: "USA / Canada" } },
];

/** An Azerbaijani number without the country code: operator or area code, then seven digits. */
const AZ_DIGITS = 9;

/** E.164: at most 15 digits, country code included; fewer than 7 is not a number anywhere. */
const MIN_TOTAL = 7;
const MAX_TOTAL = 15;

/** Loose on purpose, and the same rule the API applies: one '@', something before it, a dotted
 *  domain after it, no spaces. */
function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value);
}

/** (12)250-58-32: the dashes and brackets are put in as the visitor types. */
function formatAz(d: string): string {
  if (!d) return "";
  let out = `(${d.slice(0, 2)}`;
  if (d.length > 2) out += `)${d.slice(2, 5)}`;
  if (d.length > 5) out += `-${d.slice(5, 7)}`;
  if (d.length > 7) out += `-${d.slice(7, 9)}`;
  return out;
}

/** Two boxes at the top of the landing page: an email address and a phone number, the phone
 *  with a country picker (Azerbaijan by default). Either one is enough. Each is checked here
 *  before it is sent, with the same rules the API applies. The admin reads these under Demo
 *  requests.
 *
 *  Starts empty every time the page is opened: autofill is off, and a page restored from the
 *  browser's back/forward cache is given a fresh form instead of the old values. */
export function ContactForm() {
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const reset = (event: PageTransitionEvent) => {
      if (event.persisted) setGeneration((n) => n + 1);
    };
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  return <ContactFormFields key={generation} />;
}

/** The `website` field is a honeypot: moved off screen and out of the tab order, so a person
 *  never fills it in and a bot filling every field does. The server answers both the same. */
function ContactFormFields() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState("");
  const [iso, setIso] = useState("AZ");
  const [digits, setDigits] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<FieldError>(null);

  const country = COUNTRIES.find((c) => c.iso === iso) ?? COUNTRIES[0];
  const isAz = country.iso === "AZ";
  const maxDigits = isAz ? AZ_DIGITS : MAX_TOTAL - country.dial.length;
  const display = isAz ? formatAz(digits) : digits;

  function clearError() {
    if (error) setError(null);
  }

  function onNumberChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    let next = raw.replace(/\D/g, "");
    // Deleting a bracket or dash leaves the digits as they were. Take it as deleting the digit
    // before it, or backspace would get stuck on the punctuation.
    if (raw.length < display.length && next === digits) next = next.slice(0, -1);
    // The local trunk zero: 055 250 58 32 is the same number as 55 250 58 32.
    if (isAz && next.startsWith("0")) next = next.slice(1);
    setDigits(next.slice(0, maxDigits));
    clearError();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const emailValue = email.trim();
    const hasPhone = digits !== "";
    const phoneOk = isAz
      ? digits.length === AZ_DIGITS
      : country.dial.length + digits.length >= MIN_TOTAL && digits.length <= maxDigits;

    if (!emailValue && !hasPhone) return setError("needOne");
    if (emailValue && !isEmail(emailValue)) return setError("email");
    if (hasPhone && !phoneOk) return setError("phone");

    setError(null);
    setStatus("sending");
    try {
      await submitContactRequest({
        email: emailValue || null,
        phone: hasPhone ? `+${country.dial} ${digits}` : null,
        website: website || null,
      });
      setStatus("sent");
    } catch (e) {
      setStatus(e instanceof ApiError && e.status === 429 ? "tooMany" : "failed");
    }
  }

  if (status === "sent") {
    return <div className="contact-sent">{t("contactSent")}</div>;
  }

  const phoneError = error === "phone" ? "error" : "";

  return (
    <form className="contact-form" onSubmit={submit} noValidate autoComplete="off">
      <label className="contact-label" htmlFor="contact-email">
        {t("contactEmailLabel")}
      </label>
      <input
        id="contact-email"
        name="contact-email"
        type="email"
        autoComplete="off"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          clearError();
        }}
        maxLength={200}
        placeholder={t("contactEmailPlaceholder")}
        className={error === "email" ? "error" : undefined}
      />

      <label className="contact-label" htmlFor="contact-number">
        {t("contactPhoneLabel")}
      </label>
      <div className="contact-phone">
        <select
          aria-label={t("contactCountry")}
          value={iso}
          className={`contact-country ${phoneError}`}
          autoComplete="off"
          onChange={(e) => {
            setIso(e.target.value);
            setDigits("");
            clearError();
          }}
        >
          {COUNTRIES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.name[language]} +{c.dial}
            </option>
          ))}
        </select>
        <input
          id="contact-number"
          name="contact-number"
          className={`contact-number ${phoneError}`}
          type="tel"
          inputMode="numeric"
          autoComplete="off"
          placeholder={isAz ? "(12)250-58-32" : t("contactNumber")}
          value={display}
          onChange={onNumberChange}
        />
      </div>

      <div className="contact-trap" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {error === "needOne" && <div className="field-error">{t("contactNeedOne")}</div>}
      {error === "email" && <div className="field-error">{t("contactEmailInvalid")}</div>}
      {error === "phone" && <div className="field-error">{t("contactPhoneInvalid")}</div>}
      {status === "failed" && <div className="field-error">{t("contactFailed")}</div>}
      {status === "tooMany" && <div className="field-error">{t("contactTooMany")}</div>}

      <Button type="submit" className="contact-submit" loading={status === "sending"}>
        {t("contactSubmit")}
      </Button>
    </form>
  );
}
