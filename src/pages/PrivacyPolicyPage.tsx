import LegalDocumentLayout from "../components/LegalDocumentLayout";
import { PAGE_SEO } from "../data/seo";

const EFFECTIVE_DATE = "October 17, 2026";

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      seo={PAGE_SEO.privacy}
      eyebrow="Legal"
      title="Privacy Policy"
      effectiveDate={EFFECTIVE_DATE}
      intro="Light Upon Light (“we,” “us,” or “our”) respects your privacy. This Privacy Policy explains how we collect, use, and share information when you visit thelightuponlight.org, contact us, volunteer, book an appointment, or make a donation."
      relatedHref="/terms"
      relatedLabel="Terms & Conditions"
      sections={[
        {
          title: "1. Who we are",
          paragraphs: [
            "Light Upon Light is a 501(c)(3) nonprofit organization based in Redmond, Washington (EIN 99-2690459). Our mission is to advance advocacy, accessibility, education, and equality for differently-abled people.",
            "Contact for privacy questions: Info@thelightuponlight.org | 206-766-0884 | 16305 NE 87th St, Redmond, WA 98052.",
          ],
        },
        {
          title: "2. Information we collect",
          paragraphs: [
            "We collect information you choose to provide and limited technical data needed to operate the website.",
          ],
          bullets: [
            "Contact and inquiry details: name, email address, phone number, subject, and message when you use our contact or volunteer forms.",
            "Appointment details: information you submit when scheduling through our booking tools (including Cal.com).",
            "Donation details: name, email, billing details, donation amount, and payment status processed by our payment provider (Stripe). We do not store full card numbers on our servers.",
            "Technical data: browser type, device information, IP address, pages visited, and approximate location derived from standard web logs or hosting analytics.",
            "Communications: emails and replies related to donations, volunteering, programs, or general inquiries.",
          ],
        },
        {
          title: "3. How we use information",
          paragraphs: ["We use personal information to:"],
          bullets: [
            "Respond to messages, volunteer applications, and appointment requests.",
            "Process donations, send receipts and thank-you messages, and keep required nonprofit records.",
            "Operate, secure, and improve our website and programs.",
            "Send organizational updates you request or that are reasonably related to your relationship with us (you may opt out of non-essential emails).",
            "Comply with legal, tax, and accounting obligations.",
          ],
        },
        {
          title: "4. How we share information",
          paragraphs: [
            "We do not sell your personal information. We share information only as needed to run our services or when required by law.",
          ],
          bullets: [
            "Service providers such as Stripe (payments), FormSubmit (form delivery), EmailJS (transactional thank-you emails), Cal.com (scheduling), Supabase (website content/admin systems), and Vercel (website hosting).",
            "Professional advisors (for example accountants or attorneys) when needed for compliance.",
            "Authorities when we believe disclosure is required to meet a legal obligation or protect rights and safety.",
          ],
        },
        {
          title: "5. Donations and payment processing",
          paragraphs: [
            "Online donations are processed by Stripe. Stripe may collect payment card or bank details, billing address, and related fraud-prevention data under Stripe’s own privacy policy. Monthly donations create a recurring payment relationship managed through Stripe.",
            "We may receive confirmation details such as your name, email, amount, frequency, and transaction identifiers so we can thank you and maintain donation records.",
          ],
        },
        {
          title: "6. Cookies and similar technologies",
          paragraphs: [
            "Our site may use essential cookies or similar technologies needed for security, session continuity, and basic site function. Third-party tools embedded on pages (for example maps, video, or scheduling widgets) may set their own cookies according to their policies.",
          ],
        },
        {
          title: "7. Data retention",
          paragraphs: [
            "We keep information only as long as reasonably necessary for the purposes described above, including program operations, donor acknowledgment, and legal or tax recordkeeping. When information is no longer needed, we take steps to delete or de-identify it.",
          ],
        },
        {
          title: "8. Security",
          paragraphs: [
            "We use reasonable administrative and technical safeguards to protect information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
          ],
        },
        {
          title: "9. Children’s privacy",
          paragraphs: [
            "Our website is not directed to children under 13, and we do not knowingly collect personal information from children under 13 online. If you believe a child has provided us information, contact us and we will take appropriate steps to delete it.",
          ],
        },
        {
          title: "10. Your choices and rights",
          paragraphs: [
            "Depending on where you live, you may have rights to request access, correction, or deletion of personal information we hold about you, or to opt out of certain communications. To make a request, email Info@thelightuponlight.org. We may need to verify your identity before responding.",
          ],
        },
        {
          title: "11. Third-party links",
          paragraphs: [
            "Our website may link to third-party sites or services. Their privacy practices are governed by their own policies, and we are not responsible for their content or practices.",
          ],
        },
        {
          title: "12. Changes to this policy",
          paragraphs: [
            "We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of the site after an update means you acknowledge the revised policy.",
          ],
        },
        {
          title: "13. Contact us",
          paragraphs: [
            "Questions about this Privacy Policy or our data practices: Info@thelightuponlight.org | 206-766-0884 | Light Upon Light, 16305 NE 87th St, Redmond, WA 98052.",
          ],
        },
      ]}
    />
  );
}
