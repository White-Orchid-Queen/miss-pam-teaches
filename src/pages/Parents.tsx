import { Link } from "react-router-dom";
import { Navbar, Footer } from "@/components/landing/LandingComponents";
import { useSEO } from "@/hooks/use-seo";

const levels = [
  {
    title: "Elementary school",
    paragraphs: [
      "In grades 3 to 5, students learn to retell a story, find the main idea and explain what a character does and why. In writing, they move from one clear paragraph to several paragraphs that give an opinion with reasons and examples.",
      "I set the amount of reading and writing after I hear your child read and see their writing for a few weeks.",
    ],
  },
  {
    title: "Middle school",
    paragraphs: [
      "In grades 6 to 8, students learn to support their ideas with evidence, follow theme and motive through longer books and write essays with a clear thesis.",
      "I set the amount of reading and writing after a few weeks of seeing what your child can do, and add more as they are ready.",
    ],
  },
  {
    title: "High school",
    paragraphs: [
      "Each week, high school students read a book assignment of 5,000 to 8,000 words and write an essay about it. I set the amount of work based on your student's school load and writing ability, and every student writes at least one essay a week.",
      "New students, or those with a busy school schedule, usually start with one book assignment and its essay. Students who need more reading before taking on more writing have one essay plus an extra fiction reading. Students who write well on their own and have the time complete two or more essays, each with its own book assignment, which means 10,000 words or more of reading a week.",
    ],
  },
];

const plans = [
  ["Starting", "1 essay with its book assignment", "5,000 to 8,000 words", "New students, or a busy school load"],
  ["Building", "1 essay, plus 1 extra fiction reading", "5,000 to 8,000 words, plus the extra fiction", "Students who need more reading before more writing"],
  ["Advanced", "2 or more essays, each with a book assignment", "10,000 words or more", "Students who write well on their own and have the time"],
];

const text = "mt-4 text-lg leading-relaxed text-slate-600";
const heading = "text-2xl font-bold text-primary md:text-3xl";

const Parents = () => {
  useSEO(
    "For Parents: Weekly Reading and Writing Work | Miss Pam Teaches",
    "What elementary, middle and high school students read and write with Miss Pam, and how the weekly work is adjusted for each student.",
  );

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container mx-auto max-w-3xl px-4">
          <header className="py-10">
            <h1 className="text-4xl font-bold leading-tight text-primary md:text-5xl">
              What your child will do each week
            </h1>
            <p className={text}>
              Every student starts where they are. They read, write in their own words and revise after
              feedback. I read the work, ask questions and show them what to improve next.
            </p>
          </header>

          <section>
            <h2 className={heading}>How assignments are chosen</h2>
            <p className={text}>
              Students start slowly. The work increases gradually, based on their reading, writing and
              grammar abilities and the time they have to read and write essays.
            </p>
            <p className={text}>As a student is ready for more, their assignments can include:</p>
            <ul className={`${text} list-disc space-y-2 pl-6`}>
              <li>Books: 1 to 3 chapters at their reading level</li>
              <li>Science: grade-level chapters with a writing assignment</li>
              <li>Creative writing assignments</li>
              <li>World history: reading and writing</li>
            </ul>
            <p className={text}>
              Each week also includes grammar worksheet(s) to support writing improvement.
            </p>
          </section>

          {levels.map((level) => (
            <section key={level.title} className="mt-10">
              <h2 className={heading}>{level.title}</h2>
              {level.paragraphs.map((p) => (
                <p key={p} className={text}>{p}</p>
              ))}
            </section>
          ))}

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-base">
              <caption className="sr-only">High school weekly plans</caption>
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  {["Plan", "Each week", "Book reading", "Best for"].map((h) => (
                    <th key={h} scope="col" className="px-2 py-3 sm:px-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map(([name, ...cells]) => (
                  <tr key={name} className="border-t border-slate-200 align-top">
                    <th scope="row" className="px-2 py-3 sm:px-4 font-semibold text-primary">{name}</th>
                    {cells.map((c) => (
                      <td key={c} className="px-2 py-3 sm:px-4 text-slate-600">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className="mt-10">
            <h2 className={heading}>How we adjust</h2>
            <p className={text}>
              We adjust as we go. If the work is being rushed or your student is burning out, we scale
              back. When it becomes comfortable, we add more.
            </p>
            <Link
              to="/book-consultation"
              className="mt-8 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Book a consultation
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Parents;
