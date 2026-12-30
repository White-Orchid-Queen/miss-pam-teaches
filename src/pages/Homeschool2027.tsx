import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Navbar, Footer } from "@/components/landing/LandingComponents";
import GhlFormEmbed from "@/components/GhlFormEmbed";
import { useSEO } from "@/hooks/use-seo";
import { TPT_STORE_URL } from "@/lib/catalogue";
import {
  ADVENT_AMAZON_URL,
  ADVENT_TPT_URL,
  ROMANS_AMAZON_URL,
  ROMANS_TPT_URL,
} from "@/lib/products";

/**
 * The sign-up form on this page. It is the same form the Neon Vale sampler uses.
 * To collect interests (creative writing, historical writing, math, cursive),
 * build a new form in GoHighLevel and paste its ID here.
 */
const HOMESCHOOL_FORM_ID = "ISzthLfDpFB3cJ2FYIih";

const TPT = "https://www.teacherspayteachers.com/Product/";
const NEON_VALE_FREE_URL = `${TPT}Neon-Vale-FREE-Sci-Fi-Creative-Writing-Prompts-Story-Architect-Sampler-16059611`;
const DIAGNOSTIC_1_URL = `${TPT}Free-SAT-Math-Diagnostic-Level-1-Foundations-Check-Find-What-to-Improve-16752710`;
const DIAGNOSTIC_2_URL = `${TPT}SAT-Math-Diagnostic-Level-2-Real-SAT-Level-Questions-How-to-Improve-18270400`;
const ALGEBRA_SITE_URL = "https://algebra1.misspamteaches.com";

const linkClass =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold px-5 py-3 text-base hover:bg-primary/90 transition-colors";
const altLinkClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 font-semibold px-5 py-2.5 text-base hover:bg-amber-100 transition-colors";

const Card = ({
  tag,
  title,
  children,
}: {
  tag: string;
  title: string;
  children: React.ReactNode;
}) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
    <span className="inline-block rounded-full bg-[hsl(var(--academic-gold))] px-3 py-1 text-xs font-bold text-slate-900">
      {tag}
    </span>
    <h2 className="mt-3 text-2xl font-bold leading-snug text-primary">{title}</h2>
    {children}
  </article>
);

const Out = ({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
    <ExternalLink className="w-4 h-4" aria-hidden="true" />
  </a>
);

const Homeschool2027 = () => {
  useSEO(
    "Homeschool 2027 Free Downloads | Miss Pam Teaches",
    "Free reading, writing and math downloads for homeschool families from Miss Pam Teaches: a Neon Vale writing sampler, a math diagnostic, cursive Bible verse practice and Algebra 1 worksheets.",
  );

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container mx-auto max-w-3xl px-4">
          <header className="py-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-[hsl(var(--academic-gold))]">
              2027 Homeschool Convention Freebies
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-primary md:text-6xl">
              Welcome, homeschool families.
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-slate-600">
              Thanks for stopping by. Here are free reading, writing and math
              downloads to try at home. Start with whatever your child needs most.
            </p>
          </header>

          <div className="space-y-6">
            <Card tag="FREE" title="Neon Vale writing sampler">
              <p className="mt-2 text-lg leading-relaxed text-slate-600">
                A seven-page sampler from a story-world writing series. Kids get
                structured choices first, then write their own scenes.
              </p>
              <div className="mt-5">
                <Out href={NEON_VALE_FREE_URL} className={linkClass}>
                  Get the free sampler
                </Out>
              </div>
            </Card>

            <Card tag="MATH" title="Math diagnostic, Levels 1 and 2">
              <p className="mt-2 text-lg leading-relaxed text-slate-600">
                Find out where your child is strong and where to start. Level 1
                checks the foundations and is free. Level 2 has harder,
                SAT-style questions ($3).
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Out href={DIAGNOSTIC_1_URL} className={linkClass}>
                  Level 1, free
                </Out>
                <Out href={DIAGNOSTIC_2_URL} className={altLinkClass}>
                  Level 2
                </Out>
              </div>
            </Card>

            <Card tag="CURSIVE" title="Cursive Bible verse practice">
              <p className="mt-2 text-lg leading-relaxed text-slate-600">
                Trace and copy Scripture in cursive, then color the pages. Choose
                the Christmas Advent book or Romans 12 and 13.
              </p>
              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-semibold text-primary">
                    O Come, Let Us Adore Him
                  </p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Out href={ADVENT_TPT_URL} className={linkClass}>
                      Printable on TPT
                    </Out>
                    <Out href={ADVENT_AMAZON_URL} className={altLinkClass}>
                      Paperback on Amazon
                    </Out>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-primary">Be Ye Transformed</p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Out href={ROMANS_TPT_URL} className={linkClass}>
                      Printable on TPT
                    </Out>
                    <Out href={ROMANS_AMAZON_URL} className={altLinkClass}>
                      Paperback on Amazon
                    </Out>
                  </div>
                </div>
              </div>
            </Card>

            <Card tag="FREE" title="Algebra 1 worksheets and games">
              <p className="mt-2 text-lg leading-relaxed text-slate-600">
                Free practice sheets and chapter games that go with the Algebra 1
                Made Clear series.
              </p>
              <div className="mt-5">
                <Out href={ALGEBRA_SITE_URL} className={linkClass}>
                  Open the Algebra 1 site
                </Out>
              </div>
            </Card>
            <Card tag="MORE FREE" title="All my free downloads">
              <p className="mt-2 text-lg leading-relaxed text-slate-600">
                More free reading, writing and math resources are on Teachers Pay
                Teachers. Browse them all in one place.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link to="/store#free" className={linkClass}>
                  See the free section
                </Link>
                <Out href={TPT_STORE_URL} className={altLinkClass}>
                  Visit my TPT store
                </Out>
              </div>
            </Card>
          </div>

          <section
            id="signup"
            className="mt-14 rounded-2xl border-4 border-[hsl(var(--academic-gold))] p-6 md:p-8"
          >
            <h2 className="text-3xl font-bold text-primary">
              Want more free stuff?
            </h2>
            <p className="mt-2 text-lg text-slate-600">
              Sign up and I'll send you free resources, with a new one every few
              months.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4 md:p-6">
              <GhlFormEmbed
                formId={HOMESCHOOL_FORM_ID}
                notrack
                title="Homeschool free resources sign-up"
                className="w-full"
              />
            </div>
          </section>

          <section className="mt-12 rounded-2xl bg-amber-50 p-7">
            <h2 className="text-2xl font-bold text-primary">Hi, I'm Miss Pam.</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">
              I've tutored for almost 15 years in math, reading, writing and debate, and
              I coach STOA speech and debate.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">
              My goal is simple: clear steps that help kids feel capable.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Homeschool2027;
