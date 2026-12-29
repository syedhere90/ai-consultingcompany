import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { CONTACT_EMAIL, SERVICE_TITLES } from "@/lib/site";

type FieldErrors = Partial<
  Record<"fullName" | "email" | "serviceInterest" | "projectDetails", string>
>;

const EMPTY = { fullName: "", email: "", serviceInterest: "", projectDetails: "", trap: "" };
const fieldClass = "h-11 rounded-xl bg-surface-strong px-3.5 shadow-none";

export function Contact() {
  const submit = useServerFn(submitContact);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(EMPTY);
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  const update = (key: keyof typeof EMPTY, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const { [key as keyof FieldErrors]: _removed, ...rest } = current;
      return rest;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "fullName" ||
            key === "email" ||
            key === "serviceInterest" ||
            key === "projectDetails") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  return (
    <section id="contact" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl glass overflow-hidden rounded-3xl border border-border lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="border-b border-border bg-surface p-8 sm:p-12 lg:border-r lg:border-b-0">
          <p className="text-sm font-medium text-muted-foreground">Contact</p>
          <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Let&rsquo;s discuss your project
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Tell us what you are building and where you need help. Share as much or as little
            detail as you have today.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-surface-strong px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand-light/35"
          >
            <Mail className="size-4 text-muted-foreground" aria-hidden />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="p-8 sm:p-12">
          {sent ? (
            <div
              role="status"
              className="flex h-full min-h-80 flex-col items-center justify-center text-center"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand-light">
                <CheckCircle2 className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                Inquiry received
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Thank you. Your project details have been sent to our team.
              </p>
              <Button
                variant="pill-outline"
                size="pill"
                className="mt-6"
                onClick={() => setSent(false)}
              >
                Send another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full Name" error={errors.fullName}>
                  <Input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className={fieldClass}
                  />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={fieldClass}
                  />
                </Field>
              </div>

              <Field id="serviceInterest" label="Service Interest" error={errors.serviceInterest}>
                <Select
                  value={values.serviceInterest}
                  onValueChange={(value) => update("serviceInterest", value)}
                >
                  <SelectTrigger
                    id="serviceInterest"
                    aria-invalid={Boolean(errors.serviceInterest)}
                    className={fieldClass}
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {SERVICE_TITLES.map((title) => (
                      <SelectItem key={title} value={title} className="rounded-lg">
                        {title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field id="projectDetails" label="Project Details" error={errors.projectDetails}>
                <Textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={5}
                  placeholder="Goals, timeline, and anything else we should know."
                  value={values.projectDetails}
                  onChange={(event) => update("projectDetails", event.target.value)}
                  aria-invalid={Boolean(errors.projectDetails)}
                  className="rounded-xl bg-surface-strong px-3.5 py-3 shadow-none"
                />
              </Field>

              {/* Hidden from people; bots tend to fill it in. */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.trap}
                  onChange={(event) => update("trap", event.target.value)}
                />
              </div>

              {failed && (
                <p role="alert" className="text-sm text-destructive">
                  Your inquiry could not be sent. Please try again.
                </p>
              )}

              <Button
                type="submit"
                variant="brand"
                size="pill-lg"
                className="w-full sm:w-auto"
                disabled={mutation.isPending}
              >
                {mutation.isPending && <Loader2 className="animate-spin" aria-hidden />}
                {mutation.isPending ? "Sending…" : "Submit Inquiry"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
