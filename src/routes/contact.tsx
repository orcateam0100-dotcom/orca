import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StorefrontLayout } from "@/components/layout/storefront-layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Orca" },
      {
        name: "description",
        content:
          "Get in touch with Orca about the collection, the brand or your shopping experience.",
      },
      { property: "og:title", content: "Contact | Orca" },
      {
        property: "og:description",
        content: "A conversation with Orca. Get in touch about considered everyday clothing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <StorefrontLayout>
      <section className="contact-section">
        <span className="eyebrow">A CONVERSATION WITH ORCA</span>
        <h1>We’d love to hear from you.</h1>
        <p>Questions about a piece? A thought to share? Leave a note.</p>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Your name
            <input required name="name" autoComplete="name" />
          </label>
          <label>
            Email address
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label>
            Your message
            <textarea required name="message" rows={5} />
          </label>
          <Button variant="editorial" size="editorial" type="submit">
            Send message
          </Button>
          <p role="status">
            {sent
              ? "Your message has been validated. This preview does not send messages."
              : "Preview form · Messages are not sent."}
          </p>
        </form>
      </section>
    </StorefrontLayout>
  );
}
