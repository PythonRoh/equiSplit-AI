import { v } from "convex/values";
import { action } from "./_generated/server";
import { Resend } from "resend";

export const sendEmail = action({
  args: {
    to: v.string(),
    subject: v.string(),
    html: v.string(),
    text: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Decide API key based on recipient
    let apiKey;

    if (args.to === "rohitrout.2005@gmail.com") {
      apiKey = process.env.RESEND_API_KEY_ROHIT;
    } else if (args.to === "rrback2.o@gmail.com") {
      apiKey = process.env.RESEND_API_KEY_BACK2;
    } else if (args.to === "routr0330@gmail.com") {
      apiKey = process.env.RESEND_API_KEY_ROUTR;
    } else {
      // fallback: only allow known recipients in sandbox
      return { success: false, error: "Recipient not authorized for sandbox" };
    }

    const resend = new Resend(apiKey);

    try {
      const result = await resend.emails.send({
        from: "EquiSplit <onboarding@resend.dev>", // works in sandbox mode
        to: args.to,
        subject: args.subject,
        html: args.html,
        text: args.text,
      });

      console.log("Email sent successfully:", result);
      return { success: true, id: result.id };
    } catch (error) {
      console.error("Failed to send email:", error);
      return { success: false, error: error.message };
    }
  },
});
