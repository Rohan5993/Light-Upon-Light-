import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Seo from "./Seo";
import type { PageSeo } from "../data/seo";

type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type LegalDocumentLayoutProps = {
  seo: PageSeo;
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
  relatedHref: string;
  relatedLabel: string;
};

export default function LegalDocumentLayout({
  seo,
  eyebrow,
  title,
  effectiveDate,
  intro,
  sections,
  relatedHref,
  relatedLabel,
}: LegalDocumentLayoutProps) {
  return (
    <>
      <Seo {...seo} />
      <Header variant="dark" />
      <main className="bg-[#FAFCFF] min-h-[70vh]">
        <section className="px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="max-w-3xl mx-auto">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7107E7] mb-4">
              {eyebrow}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
              {title}
            </h1>
            <p className="text-sm font-medium text-slate-500 mb-8">
              Last updated: {effectiveDate}
            </p>
            <p className="text-slate-700 font-medium leading-relaxed mb-10">{intro}</p>

            <div className="space-y-9">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">{section.title}</h2>
                  <div className="space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)} className="text-slate-600 leading-relaxed font-medium">
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="list-disc pl-5 space-y-2 text-slate-600 font-medium leading-relaxed">
                        {section.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-500 font-medium">
              Also see our{" "}
              <Link to={relatedHref} className="text-[#7107E7] font-semibold hover:underline">
                {relatedLabel}
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer topPaddingClass="pt-[42px] md:pt-[50px]" />
    </>
  );
}
