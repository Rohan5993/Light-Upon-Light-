import LegalDocumentLayout from "../components/LegalDocumentLayout";
import { PAGE_SEO } from "../data/seo";

const EFFECTIVE_DATE = "October 17, 2026";

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      seo={PAGE_SEO.terms}
      eyebrow="Legal"
      title="Terms & Conditions"
      effectiveDate={EFFECTIVE_DATE}
      intro="These Terms & Conditions (“Terms”) govern your use of thelightuponlight.org and related online services operated by Light Upon Light. By accessing or using our website, you agree to these Terms."
      relatedHref="/privacy"
      relatedLabel="Privacy Policy"
      sections={[
        {
          title: "1. About Light Upon Light",
          paragraphs: [
            "Light Upon Light is a 501(c)(3) nonprofit organization based in Redmond, Washington (EIN 99-2690459). We advance advocacy, accessibility, education, and equality for differently-abled people.",
            "Contact: Info@thelightuponlight.org | 206-766-0884 | 16305 NE 87th St, Redmond, WA 98052.",
          ],
        },
        {
          title: "2. Using our website",
          paragraphs: [
            "You may use this website for lawful purposes only. You agree not to misuse the site, attempt unauthorized access, interfere with security or operations, scrape content in a way that harms the site, or submit false or harmful content through our forms.",
            "We may update, suspend, or discontinue any part of the website at any time without notice.",
          ],
        },
        {
          title: "3. Donations",
          paragraphs: [
            "Donations made through our website support Light Upon Light’s charitable mission. Light Upon Light is a registered 501(c)(3) nonprofit; eligible donations are generally tax-deductible to the extent allowed by law. Please consult your tax advisor for advice specific to your situation.",
            "Online payments are processed by Stripe. By donating, you also agree to Stripe’s applicable terms. One-time donations are charged when you complete checkout. Monthly donations create a recurring charge for the amount you select until you cancel.",
            "To cancel a monthly donation, use the cancellation options in Stripe’s receipt or customer communications, or contact us at Info@thelightuponlight.org and we will help you stop future charges.",
            "Unless required by law or caused by an obvious processing error, donations are generally non-refundable. If you believe a charge was made in error, contact us promptly.",
          ],
        },
        {
          title: "4. Volunteer, contact, and appointment requests",
          paragraphs: [
            "Submitting a contact form, volunteer interest form, or appointment request does not create a guaranteed placement, partnership, or meeting. We will review requests and respond as capacity allows. You agree that information you submit is accurate to the best of your knowledge.",
          ],
        },
        {
          title: "5. Programs and content",
          paragraphs: [
            "Program descriptions, schedules, locations, and impact statements on this website are provided for general information and may change. Participation in programs may be subject to additional guidelines, eligibility criteria, or partner-school or venue rules.",
            "Website content—including text, graphics, logos, photos, and videos—is owned by Light Upon Light or used with permission. You may not copy, redistribute, or commercially exploit our content without prior written consent, except for personal, non-commercial sharing that credits Light Upon Light and does not misrepresent our work.",
          ],
        },
        {
          title: "6. Third-party services and links",
          paragraphs: [
            "Our site may include links or integrations to third-party services such as Stripe, Cal.com, social platforms, maps, or video hosts. We are not responsible for third-party sites, content, or practices. Your use of those services is governed by their terms and policies.",
          ],
        },
        {
          title: "7. No professional advice",
          paragraphs: [
            "Content on this website is for general informational and educational purposes. It is not legal, medical, financial, or professional advice. Do not rely on website content as a substitute for advice from a qualified professional.",
          ],
        },
        {
          title: "8. Disclaimers",
          paragraphs: [
            "THE WEBSITE AND ITS CONTENT ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE FULLEST EXTENT PERMITTED BY LAW, LIGHT UPON LIGHT DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.",
          ],
        },
        {
          title: "9. Limitation of liability",
          paragraphs: [
            "TO THE FULLEST EXTENT PERMITTED BY LAW, LIGHT UPON LIGHT AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND VOLUNTEERS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR DATA, ARISING FROM YOUR USE OF THE WEBSITE OR INABILITY TO USE IT. OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF THESE TERMS OR THE WEBSITE WILL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU DONATED THROUGH THE WEBSITE IN THE THREE MONTHS BEFORE THE CLAIM OR (B) ONE HUNDRED U.S. DOLLARS ($100).",
            "Some jurisdictions do not allow certain limitations; in those cases, our liability is limited to the maximum extent permitted by law.",
          ],
        },
        {
          title: "10. Indemnity",
          paragraphs: [
            "You agree to indemnify and hold harmless Light Upon Light and its officers, directors, employees, and volunteers from claims, damages, losses, and expenses (including reasonable attorneys’ fees) arising out of your misuse of the website or violation of these Terms.",
          ],
        },
        {
          title: "11. Privacy",
          paragraphs: [
            "Our collection and use of personal information is described in our Privacy Policy. By using the website, you acknowledge that policy.",
          ],
        },
        {
          title: "12. Changes to these Terms",
          paragraphs: [
            "We may revise these Terms from time to time. The “Last updated” date will change when we do. Continued use of the website after changes become effective constitutes acceptance of the updated Terms.",
          ],
        },
        {
          title: "13. Governing law",
          paragraphs: [
            "These Terms are governed by the laws of the State of Washington, without regard to conflict-of-law principles. Exclusive venue for disputes arising from these Terms or the website will be the state or federal courts located in Washington, unless applicable law requires otherwise.",
          ],
        },
        {
          title: "14. Contact",
          paragraphs: [
            "Questions about these Terms: Info@thelightuponlight.org | 206-766-0884 | Light Upon Light, 16305 NE 87th St, Redmond, WA 98052.",
          ],
        },
      ]}
    />
  );
}
