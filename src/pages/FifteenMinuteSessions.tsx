import { Navbar, Footer } from "@/components/landing/LandingComponents";
import GhlFormEmbed from "@/components/GhlFormEmbed";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";

/** Same form as /book-consultation. */
const CONSULTATION_FORM_ID = "C8nHmdMX1y6Jm1l78IUm";
/** The same free sample packet that the Grammar page offers. */
const SAMPLE_PACKET_URL =
  "https://vibe.filesafe.space/1778675984868425758/attachments/30444981-e678-4182-90fb-b8a31d7c5a94.png";

/** Math options, from the lowest cost up. */
const TPT = "https://www.teacherspayteachers.com/Product/";
const mathSteps = [
  {
    title: "SAT Math Diagnostic, Level 1: free",
    text: "Check the foundations and find what to improve.",
    action: "Get Level 1",
    href: `${TPT}Free-SAT-Math-Diagnostic-Level-1-Foundations-Check-Find-What-to-Improve-16752710`,
  },
  {
    title: "SAT Math Diagnostic, Level 2: $3",
    text: "Harder, SAT-level questions.",
    action: "Get Level 2",
    href: `${TPT}SAT-Math-Diagnostic-Level-2-Real-SAT-Level-Questions-How-to-Improve-18270400`,
  },
  {
    title: "Workbooks on Amazon",
    text: "Algebra 1 practice to work through at home, including Florida EOC and Texas STAAR review.",
    action: "See the workbooks",
    href: "/store#florida",
  },
  {
    title: "One-on-one SAT Math assessment: $45",
    text: "Do one module in 35 minutes, then we meet on Zoom for 30 minutes to go over your errors. Includes a two-page report and a 10-minute video.",
    action: "Get the assessment",
    href: "https://1600sat.gumroad.com/l/1600SAT",
  },
];

/** One planned packet for each SAT Math domain, with the skills inside it. */
const intensives = [
  {
    name: "Algebra Intensive",
    domain: "Algebra",
    skills: [
      "Linear equations in one variable",
      "Linear functions",
      "Linear equations in two variables",
      "Systems of two linear equations",
      "Linear inequalities",
    ],
  },
  {
    name: "Advanced Algebra Intensive",
    domain: "Advanced Math",
    skills: [
      "Nonlinear functions",
      "Nonlinear equations and systems",
      "Equivalent expressions",
    ],
  },
  {
    name: "Geometry Intensive",
    domain: "Geometry and Trigonometry",
    skills: [
      "Area and volume",
      "Lines, angles and triangles",
      "Right triangles and trigonometry",
      "Circles",
    ],
  },
  {
    name: "Statistics and Probability Intensive",
    domain: "Problem-Solving and Data Analysis",
    skills: [
      "Ratios, rates, proportions and units",
      "Percentages",
      "One-variable data",
      "Two-variable data and scatterplots",
      "Probability and conditional probability",
      "Inference and margin of error",
      "Evaluating statistical claims",
    ],
  },
];

const skills = [
  {
    title: "Reading",
    text: "Short passages and prompts that help your child understand what they read and explain it.",
  },
  {
    title: "Writing",
    text: "Feedback on your child's writing, with clear next steps to make it stronger.",
  },
  {
    title: "Grammar",
    text: "Sentences, punctuation and usage, practiced in your child's own writing.",
  },
];

const FifteenMinuteSessions = () => {
  useSEO(
    "15-Minute Reading, Writing & Grammar Sessions | Miss Pam Teaches",
    "One short session a week in reading, writing and grammar with Miss Pam. Four 15-minute sessions for $100.",
  );

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container mx-auto max-w-3xl px-4">
          <header className="py-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[hsl(var(--academic-gold))]">
              Reading · Writing · Grammar
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-primary md:text-6xl">
              15 minutes a week with Miss Pam
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-slate-600">
              One short, focused session each week to keep your child's reading,
              writing and grammar moving forward.
            </p>

            <div className="mt-8 rounded-2xl border-4 border-[hsl(var(--academic-gold))] p-6">
              <p className="text-5xl font-bold text-primary">$100</p>
              <p className="mt-2 text-xl font-semibold text-slate-700">
                Four 15-minute sessions
              </p>
              <p className="mt-2 text-base text-slate-600">
                Single sessions: $25 for 15 minutes, $40 for 30 minutes, $70 for
                an hour.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-14 px-6 text-lg">
                  <a href="#ask">Try it, talk or schedule</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 px-6 text-lg"
                >
                  <a
                    href={SAMPLE_PACKET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    See a free sample
                  </a>
                </Button>
              </div>
            </div>
          </header>

          <section>
            <h2 className="text-center text-3xl font-bold text-primary">
              What we work on
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {skills.map((skill) => (
                <article
                  key={skill.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <h3 className="text-xl font-bold text-primary">
                    {skill.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    {skill.text}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-2xl bg-amber-50 p-7">
            <h2 className="text-2xl font-bold text-primary">Hi, I'm Miss Pam.</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">
              I've tutored for almost 15 years in math, reading, writing and
              debate. My goal is simple: clear steps that help kids feel capable.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-slate-200 p-7">
            <h2 className="text-center text-2xl font-bold text-primary">
              Math help at every budget
            </h2>
            <ul className="mt-5 divide-y divide-slate-200">
              {mathSteps.map((step) => (
                <li
                  key={step.title}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-primary">
                      {step.title}
                    </h3>
                    <p className="leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </div>
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-semibold text-primary underline underline-offset-4"
                  >
                    {step.action}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-center">
              <a
                href="https://1600sat.online/free-diagnostic"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                See all my SAT Math options
              </a>
            </p>
          </section>

          <section className="mt-12 rounded-2xl bg-slate-50 p-7 text-center">
            <h2 className="text-2xl font-bold text-primary">
              Interested in an intensive packet?
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Tell me which one you'd like. I'm gathering interest before I make
              them.
            </p>
            <p className="mt-3 text-lg text-slate-600">
              Each planned set has a 50-question test, solutions and practice
              questions, and a second 50-question test on the same topic. $15 to
              work through on your own. Want a live review with me? Add 30
              minutes for $40.
            </p>
            <div className="mt-5 grid gap-4 text-left sm:grid-cols-2">
              {intensives.map((packet) => (
                <article
                  key={packet.name}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-lg font-bold text-primary">
                    {packet.name}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500">
                    Domain: {packet.domain}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                    {packet.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <Button asChild size="lg" variant="outline" className="mt-6">
              <a href="#ask">Ask about a packet</a>
            </Button>
          </section>

          <section id="ask" className="mt-12 scroll-mt-24">
            <h2 className="text-center text-3xl font-bold text-primary">
              Want to try it, talk, or schedule a time?
            </h2>
            <p className="mt-3 text-center text-lg text-slate-600">
              Fill out the form to ask a question or set up an appointment. Let
              me know you're interested in the 15-minute sessions.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4 md:p-6">
              <GhlFormEmbed
                formId={CONSULTATION_FORM_ID}
                notrack
                title="15-minute sessions: questions and appointments"
                className="w-full"
              />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FifteenMinuteSessions;
