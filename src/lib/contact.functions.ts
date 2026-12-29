import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { fullName, email, serviceInterest, projectDetails, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: fullName,
      email,
      service_interest: serviceInterest,
      project_details: projectDetails,
    });
    if (error) {
      console.error("contact submission failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    // Emails the project's owner on every run, in the preview too.
    const result = await notifyOwner(
      {
        subject: "New project inquiry from the website",
        text: `Name: ${fullName}\nEmail: ${email}\nService: ${serviceInterest}\n\n${projectDetails}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
