import { z } from "zod";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 200,
  subjectMin: 3,
  subjectMax: 200,
  messageMin: 10,
  messageMax: 4000,
} as const;

export type ContactValidationCode =
  | "nameRequired"
  | "nameMin"
  | "nameMax"
  | "emailRequired"
  | "emailInvalid"
  | "emailMax"
  | "subjectRequired"
  | "subjectMin"
  | "subjectMax"
  | "messageRequired"
  | "messageMin"
  | "messageMax"
  | "captchaRequired";

export type ContactValidationMessages = Record<ContactValidationCode, string>;

export const defaultContactValidationMessages: ContactValidationMessages = {
  nameRequired: "Please enter your name.",
  nameMin: "Name must be at least 2 characters.",
  nameMax: "Keep your name under 120 characters.",
  emailRequired: "Please enter your email address.",
  emailInvalid: "Enter a valid email address (e.g. name@domain.com).",
  emailMax: "Email address is too long.",
  subjectRequired: "Please add a short subject.",
  subjectMin: "Subject must be at least 3 characters.",
  subjectMax: "Keep the subject under 200 characters.",
  messageRequired: "Please write a message.",
  messageMin: "Add at least 10 characters so I have enough context.",
  messageMax: "Keep your message under 4,000 characters.",
  captchaRequired: "Please complete the security check before sending.",
};

export function createContactSchema(
  messages: ContactValidationMessages = defaultContactValidationMessages,
) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, messages.nameRequired)
      .min(CONTACT_LIMITS.nameMin, messages.nameMin)
      .max(CONTACT_LIMITS.nameMax, messages.nameMax),
    email: z
      .string()
      .trim()
      .min(1, messages.emailRequired)
      .max(CONTACT_LIMITS.emailMax, messages.emailMax)
      .email(messages.emailInvalid),
    subject: z
      .string()
      .trim()
      .min(1, messages.subjectRequired)
      .min(CONTACT_LIMITS.subjectMin, messages.subjectMin)
      .max(CONTACT_LIMITS.subjectMax, messages.subjectMax),
    message: z
      .string()
      .trim()
      .min(1, messages.messageRequired)
      .min(CONTACT_LIMITS.messageMin, messages.messageMin)
      .max(CONTACT_LIMITS.messageMax, messages.messageMax),
    turnstileToken: z.string().min(1, messages.captchaRequired),
  });
}

export const contactSchema = createContactSchema();

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactValues;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactResult =
  | { status: "ok" }
  | { status: "error"; message: string; fieldErrors?: ContactFieldErrors };

export const initialContactValues: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  turnstileToken: "",
};

const contactFields = new Set<ContactField>([
  "name",
  "email",
  "subject",
  "message",
  "turnstileToken",
]);

export function getContactFieldErrors(
  error: z.ZodError<ContactValues>,
): ContactFieldErrors {
  const fieldErrors: ContactFieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (
      typeof key === "string" &&
      contactFields.has(key as ContactField) &&
      !fieldErrors[key as ContactField]
    ) {
      fieldErrors[key as ContactField] = issue.message;
    }
  }

  return fieldErrors;
}

export function validateContactField(
  field: ContactField,
  value: string,
  messages: ContactValidationMessages = defaultContactValidationMessages,
): string | undefined {
  const schema = createContactSchema(messages);
  const result = schema.shape[field].safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}
