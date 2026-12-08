import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { ActionLink, Button } from "@/components/common/Button";
import { InstagramIcon } from "@/components/common/InstagramIcon";
import {
  BUDGET_IDS,
  EMPTY_CONTACT_FORM,
  EVENT_CATEGORY_IDS,
  type ContactFormState,
} from "@/data/contact";
import { BRAND_CONFIG, getWhatsAppUrl } from "@/lib/brand";
import { LOCAL_MEDIA } from "@/lib/localMedia";

type ContactField = keyof ContactFormState;
type FormErrors = Partial<Record<ContactField, string>>;
type SubmissionState = "idle" | "submitting" | "success" | "error";

const inputClassName =
  "mt-2 w-full rounded-xl border bg-pure-white px-4 py-3 text-sm text-deep-charcoal shadow-xs outline-none transition-colors placeholder:text-deep-charcoal/40 focus:border-royal-maroon focus:ring-2 focus:ring-royal-maroon/10";

function getLocalDateString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function getInitialForm(searchParams: URLSearchParams): ContactFormState {
  const category = searchParams.get("category") || "";
  const budget = searchParams.get("budget") || "";
  const selectedEvent = searchParams.get("event");
  const selectedPackage = searchParams.get("package");
  const selectedPrice = searchParams.get("price");
  const packageContext = [
    selectedEvent ? `Event: ${selectedEvent}` : "",
    selectedPackage ? `Package: ${selectedPackage}` : "",
    selectedPrice ? `Displayed package price: ${selectedPrice}` : "",
  ].filter(Boolean).join("\n");

  return {
    ...EMPTY_CONTACT_FORM,
    eventCategory: EVENT_CATEGORY_IDS.includes(category as (typeof EVENT_CATEGORY_IDS)[number])
      ? category
      : "",
    budget: BUDGET_IDS.includes(budget as (typeof BUDGET_IDS)[number]) ? budget : "",
    requirements: packageContext,
  };
}

const INDIAN_MOBILE_PATTERN = /^(?:\+91[\s-]?)?[6-9](?:[\s-]?\d){9}$/;

function validateContactForm(form: ContactFormState, messages: Record<string, string>) {
  const errors: FormErrors = {};
  const trimmedName = form.name.trim();
  const trimmedPhone = form.phone.trim();
  const trimmedEmail = form.email.trim();
  const trimmedLocation = form.eventLocation.trim();
  const guests = Number(form.guestCount);

  if (!trimmedName) errors.name = messages.nameRequired;
  else if (trimmedName.length < 2) errors.name = messages.nameShort;

  if (!trimmedPhone) errors.phone = messages.phoneRequired;
  else if (!INDIAN_MOBILE_PATTERN.test(trimmedPhone)) {
    errors.phone = messages.phoneInvalid;
  }

  if (!trimmedEmail) errors.email = messages.emailRequired;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = messages.emailInvalid;
  }

  if (!EVENT_CATEGORY_IDS.includes(form.eventCategory as (typeof EVENT_CATEGORY_IDS)[number])) {
    errors.eventCategory = messages.categoryRequired;
  }

  if (!form.eventDate) errors.eventDate = messages.dateRequired;
  else if (form.eventDate < getLocalDateString()) errors.eventDate = messages.datePast;

  if (!trimmedLocation) errors.eventLocation = messages.locationRequired;
  if (!form.guestCount) errors.guestCount = messages.guestsRequired;
  else if (!Number.isInteger(guests) || guests < 1) errors.guestCount = messages.guestsInvalid;

  if (!BUDGET_IDS.includes(form.budget as (typeof BUDGET_IDS)[number])) {
    errors.budget = messages.budgetRequired;
  }

  if (form.requirements.length > 2000) errors.requirements = messages.requirementsLong;

  return errors;
}

export function ContactPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<ContactFormState>(() => getInitialForm(searchParams));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const submissionControllerRef = useRef<AbortController | null>(null);

  const minEventDate = useMemo(() => getLocalDateString(), []);
  const whatsappUrl = getWhatsAppUrl();
  const hasAddress = Boolean(BRAND_CONFIG.companyAddress);
  const hasMap = Boolean(BRAND_CONFIG.companyAddress && BRAND_CONFIG.mapEmbedUrl);

  useEffect(() => {
    return () => submissionControllerRef.current?.abort();
  }, []);

  const validationMessages = {
    nameRequired: t("contactPage.form.errors.nameRequired"),
    nameShort: t("contactPage.form.errors.nameShort"),
    phoneRequired: t("contactPage.form.errors.phoneRequired"),
    phoneInvalid: t("contactPage.form.errors.phoneInvalid"),
    emailRequired: t("contactPage.form.errors.emailRequired"),
    emailInvalid: t("contactPage.form.errors.emailInvalid"),
    categoryRequired: t("contactPage.form.errors.categoryRequired"),
    dateRequired: t("contactPage.form.errors.dateRequired"),
    datePast: t("contactPage.form.errors.datePast"),
    locationRequired: t("contactPage.form.errors.locationRequired"),
    guestsRequired: t("contactPage.form.errors.guestsRequired"),
    guestsInvalid: t("contactPage.form.errors.guestsInvalid"),
    budgetRequired: t("contactPage.form.errors.budgetRequired"),
    requirementsLong: t("contactPage.form.errors.requirementsLong"),
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as ContactField;
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (submissionState !== "idle") setSubmissionState("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionState("idle");

    const nextErrors = validateContactForm(form, validationMessages);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!BRAND_CONFIG.enquiryEndpoint) {
      setSubmissionState("error");
      return;
    }

    setSubmissionState("submitting");
    const controller = new AbortController();
    submissionControllerRef.current = controller;

    try {
      const payload = new URLSearchParams({
        ...form,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        eventLocation: form.eventLocation.trim(),
        requirements: form.requirements.trim(),
      });

      const response = await fetch(BRAND_CONFIG.enquiryEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        signal: controller.signal,
        body: payload,
      });

      if (!response.ok) throw new Error(`Enquiry request failed with ${response.status}`);
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (result.ok !== true) throw new Error(result.error || "The enquiry service rejected this request.");

      setSubmissionState("success");
      setForm(EMPTY_CONTACT_FORM);
      setErrors({});
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setSubmissionState("error");
    } finally {
      if (submissionControllerRef.current === controller) {
        submissionControllerRef.current = null;
      }
    }
  };

  return (
    <>
      <section
        data-motion-static
        className="relative overflow-hidden border-b border-warm-peach/20 bg-cover bg-center"
        style={{
          backgroundImage: `url(${LOCAL_MEDIA.pageHeroes.contact})`,
        }}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(100deg,rgba(20,3,10,.88),rgba(43,7,22,.62)_55%,rgba(0,0,0,.72))]" />
        <div data-page-intro className="editorial-container relative grid min-h-[34rem] items-end gap-10 pb-12 pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,25rem)] lg:pb-16">
          <div className="max-w-3xl">
            <p className="editorial-kicker !text-warm-peach">{t("contactPage.hero.kicker")}</p>
            <h1 className="mt-5 max-w-3xl font-heading text-5xl font-semibold leading-[.98] text-warm-ivory sm:text-6xl md:text-7xl">{t("contactPage.hero.title")}</h1>
            <div className="mt-7 flex items-center gap-3" aria-hidden="true"><span className="h-px w-16 bg-warm-peach" /><span className="h-2.5 w-2.5 rotate-45 bg-terracotta" /><span className="h-px w-8 bg-warm-ivory/70" /></div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-warm-ivory/85 md:text-xl">{t("contactPage.hero.subtitle")}</p>
          </div>
          <div className="rounded-2xl border border-warm-peach/40 bg-warm-ivory/95 p-6 text-sm leading-relaxed text-deep-charcoal shadow-[0_18px_50px_rgba(0,0,0,.25)] backdrop-blur-sm">
            <p className="font-heading text-2xl font-semibold text-royal-maroon">{t("contactPage.hero.noteTitle")}</p>
            <p className="mt-3 text-deep-charcoal/75">{t("contactPage.hero.noteDescription")}</p>
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="bg-warm-ivory/55 py-12 md:py-20">
        <div className="editorial-container grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] lg:gap-10">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-3xl border border-deep-charcoal/10 bg-pure-white p-5 shadow-[var(--shadow-card)] sm:p-7 md:p-9"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-deep-charcoal/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="editorial-kicker">{t("contactPage.form.kicker")}</p>
                <h2 className="mt-2 font-heading text-3xl font-semibold text-royal-maroon">
                  {t("contactPage.form.title")}
                </h2>
              </div>
              <p className="text-xs text-deep-charcoal/60">{t("contactPage.form.requiredNote")}</p>
            </div>

            <div className="mt-7 grid gap-x-6 gap-y-5 md:grid-cols-2">
              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.name.label")}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.name ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  placeholder={t("contactPage.form.fields.name.placeholder")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? <FieldError id="name-error" message={errors.name} /> : null}
              </label>

              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.phone.label")}
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.phone ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  placeholder={t("contactPage.form.fields.phone.placeholder")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone ? <FieldError id="phone-error" message={errors.phone} /> : null}
              </label>

              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.email.label")}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.email ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  placeholder={t("contactPage.form.fields.email.placeholder")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? <FieldError id="email-error" message={errors.email} /> : null}
              </label>

              <FormSelect
                name="eventCategory"
                label={t("contactPage.form.fields.eventCategory.label")}
                value={form.eventCategory}
                onChange={handleChange}
                error={errors.eventCategory}
                placeholder={t("contactPage.form.fields.eventCategory.placeholder")}
              >
                {EVENT_CATEGORY_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t(`contactPage.form.fields.eventCategory.options.${id}`)}
                  </option>
                ))}
              </FormSelect>

              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.eventDate.label")}
                <input
                  name="eventDate"
                  type="date"
                  min={minEventDate}
                  required
                  value={form.eventDate}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.eventDate ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  aria-invalid={Boolean(errors.eventDate)}
                  aria-describedby={errors.eventDate ? "event-date-error" : undefined}
                />
                {errors.eventDate ? <FieldError id="event-date-error" message={errors.eventDate} /> : null}
              </label>

              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.eventLocation.label")}
                <input
                  name="eventLocation"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={form.eventLocation}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.eventLocation ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  placeholder={t("contactPage.form.fields.eventLocation.placeholder")}
                  aria-invalid={Boolean(errors.eventLocation)}
                  aria-describedby={errors.eventLocation ? "event-location-error" : undefined}
                />
                {errors.eventLocation ? <FieldError id="event-location-error" message={errors.eventLocation} /> : null}
              </label>

              <label className="block text-sm font-medium text-deep-charcoal">
                {t("contactPage.form.fields.guestCount.label")}
                <input
                  name="guestCount"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={form.guestCount}
                  onChange={handleChange}
                  className={`${inputClassName} ${errors.guestCount ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                  placeholder={t("contactPage.form.fields.guestCount.placeholder")}
                  aria-invalid={Boolean(errors.guestCount)}
                  aria-describedby={errors.guestCount ? "guest-count-error" : undefined}
                />
                {errors.guestCount ? <FieldError id="guest-count-error" message={errors.guestCount} /> : null}
              </label>

              <FormSelect
                name="budget"
                label={t("contactPage.form.fields.budget.label")}
                value={form.budget}
                onChange={handleChange}
                error={errors.budget}
                placeholder={t("contactPage.form.fields.budget.placeholder")}
              >
                {BUDGET_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t(`contactPage.form.fields.budget.options.${id}`)}
                  </option>
                ))}
              </FormSelect>
            </div>

            <label className="mt-5 block text-sm font-medium text-deep-charcoal">
              {t("contactPage.form.fields.requirements.label")}
              <textarea
                name="requirements"
                rows={5}
                value={form.requirements}
                onChange={handleChange}
                className={`${inputClassName} resize-y ${errors.requirements ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
                placeholder={t("contactPage.form.fields.requirements.placeholder")}
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={errors.requirements ? "requirements-error" : undefined}
              />
              {errors.requirements ? <FieldError id="requirements-error" message={errors.requirements} /> : null}
            </label>

            <div className="mt-6 flex flex-col gap-4 border-t border-deep-charcoal/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submissionState === "submitting"}
                rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
              >
                {submissionState === "submitting"
                  ? t("contactPage.form.submitting")
                  : t("contactPage.form.submit")}
              </Button>
            </div>

            {submissionState === "success" ? (
              <StatusMessage tone="success" icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
                {t("contactPage.form.success")}
              </StatusMessage>
            ) : null}
            {submissionState === "error" ? (
              <StatusMessage tone="error" icon={<AlertCircle className="h-5 w-5" aria-hidden="true" />}>
                {BRAND_CONFIG.enquiryEndpoint
                  ? t("contactPage.form.failure")
                  : t("contactPage.form.notConfigured")}
              </StatusMessage>
            ) : null}
          </form>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-royal-maroon/15 bg-royal-maroon p-6 text-warm-ivory shadow-[var(--shadow-card)] md:p-8">
              <p className="editorial-kicker">{t("contactPage.details.kicker")}</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-warm-ivory">
                {t("contactPage.details.title")}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-warm-ivory/75">
                {t("contactPage.details.subtitle")}
              </p>

              <dl className="mt-7 space-y-5 border-t border-warm-ivory/20 pt-6 text-sm">
                <ContactDetail
                  icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  label={t("contactPage.details.phoneLabel")}
                  value={BRAND_CONFIG.companyPhone || t("contactPage.details.notConfigured")}
                  href={BRAND_CONFIG.companyPhone ? `tel:${BRAND_CONFIG.companyPhone}` : undefined}
                />
                <ContactDetail
                  icon={<Mail className="h-4 w-4" aria-hidden="true" />}
                  label={t("contactPage.details.emailLabel")}
                  value={BRAND_CONFIG.companyEmail || t("contactPage.details.notConfigured")}
                  href={BRAND_CONFIG.companyEmail ? `mailto:${BRAND_CONFIG.companyEmail}` : undefined}
                />
                <ContactDetail
                  icon={<InstagramIcon className="h-4 w-4" aria-hidden="true" />}
                  label={t("contactPage.details.instagramLabel")}
                  value={BRAND_CONFIG.instagramUrl ? "@goodvision.events" : t("contactPage.details.notConfigured")}
                  href={BRAND_CONFIG.instagramUrl || undefined}
                  external
                />
                <ContactDetail
                  icon={<MapPin className="h-4 w-4" aria-hidden="true" />}
                  label={t("contactPage.details.addressLabel")}
                  value={BRAND_CONFIG.companyAddress || t("contactPage.details.notConfigured")}
                />
              </dl>

              {whatsappUrl ? (
                <ActionLink
                  external
                  to={whatsappUrl}
                  variant="secondary"
                  size="md"
                  className="mt-6 w-full"
                  leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  rightIcon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  {t("contactPage.details.whatsappCta")}
                </ActionLink>
              ) : (
                <div className="mt-6 rounded-xl border border-deep-charcoal/10 bg-pure-white px-4 py-3 text-xs leading-relaxed text-deep-charcoal/65">
                  {t("contactPage.details.whatsappNotConfigured")}
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-3xl border border-deep-charcoal/10 bg-pure-white shadow-[var(--shadow-soft)]">
              <div className="flex items-start gap-3 border-b border-deep-charcoal/10 bg-warm-peach/35 p-5">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-royal-maroon">
                    {t("contactPage.map.title")}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-deep-charcoal/70">
                    {t("contactPage.map.subtitle")}
                  </p>
                </div>
              </div>
              {hasMap ? (
                <>
                  <iframe
                    title={t("contactPage.map.iframeTitle")}
                    src={BRAND_CONFIG.mapEmbedUrl || undefined}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-64 w-full border-0"
                  />
                  {BRAND_CONFIG.mapLinkUrl ? (
                    <a
                      href={BRAND_CONFIG.mapLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 border-t border-deep-charcoal/10 px-5 py-3 text-xs font-semibold uppercase tracking-[.14em] text-royal-maroon transition hover:text-terracotta"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </>
              ) : (
                <div className="flex min-h-56 items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(245,210,179,0.7),transparent_38%),linear-gradient(135deg,#fff8ef,#f5d2b3)] p-6 text-center">
                  <div className="max-w-xs">
                    <MapPin className="mx-auto h-8 w-8 text-royal-maroon/70" aria-hidden="true" />
                    <p className="mt-3 font-heading text-2xl font-semibold text-royal-maroon">
                      {hasAddress ? t("contactPage.map.addressOnly") : t("contactPage.map.notConfigured")}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-deep-charcoal/70">
                      {t("contactPage.map.configurationNote")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

interface FieldErrorProps {
  id: string;
  message: string;
}

function FieldError({ id, message }: FieldErrorProps) {
  return (
    <span id={id} className="mt-1.5 block text-xs font-medium text-royal-maroon" role="alert">
      {message}
    </span>
  );
}

interface FormSelectProps {
  name: string;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  error?: string;
  placeholder: string;
  children: ReactNode;
}

function FormSelect({ name, label, value, onChange, error, placeholder, children }: FormSelectProps) {
  const errorId = `${name}-error`;
  return (
    <label className="block text-sm font-medium text-deep-charcoal">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange}
        required
        className={`${inputClassName} ${error ? "border-royal-maroon" : "border-deep-charcoal/15"}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <option value="">{placeholder}</option>
        {children}
      </select>
      {error ? <FieldError id={errorId} message={error} /> : null}
    </label>
  );
}

interface StatusMessageProps {
  tone: "success" | "error";
  icon: ReactNode;
  children: ReactNode;
}

function StatusMessage({ tone, icon, children }: StatusMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed ${tone === "success"
          ? "border-royal-green/25 bg-royal-green/8 text-royal-green"
          : "border-royal-maroon/25 bg-royal-maroon/6 text-royal-maroon"
        }`}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span>{children}</span>
    </div>
  );
}

interface ContactDetailProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

function ContactDetail({ icon, label, value, href, external }: ContactDetailProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pure-white text-terracotta shadow-xs">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-wider text-warm-ivory/60">{label}</dt>
        <dd className="mt-1 break-words text-warm-ivory/90">
          {href ? (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="transition-colors hover:text-warm-peach"
            >
              {value}
            </a>
          ) : (
            value
          )}
        </dd>
      </div>
    </div>
  );
}
