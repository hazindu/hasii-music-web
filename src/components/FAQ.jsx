import { ArrowRight } from "lucide-react";
import { FAQ as faqs } from "../seo/data";

// Questions and answers live in src/seo/data.js, which also feeds the
// FAQPage structured data, so the page and the JSON-LD always match.
const FAQ = () => {
  return (
    <section
      id="faq"
      className="py-24 bg-brand-surface dark:bg-slate-950 relative border-t border-brand-border dark:border-brand-border-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <p className="text-sm font-bold tracking-widest text-brand-primary uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark dark:text-white leading-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-border dark:bg-brand-border-dark border border-brand-border dark:border-brand-border-dark overflow-hidden rounded-sm">
          {faqs.map(({ q, a, link }) => (
            <div key={q} className="bg-white dark:bg-brand-dark p-8 flex flex-col">
              <h3 className="text-lg font-semibold text-brand-dark dark:text-white mb-2">
                {q}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {a}
              </p>
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel={link.rel ? `${link.rel} noopener` : "noopener noreferrer"}
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
