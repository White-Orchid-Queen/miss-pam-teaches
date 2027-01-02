import { Navbar, Footer } from "@/components/landing/LandingComponents";
import { useSEO } from "@/hooks/use-seo";
import { PLATFORMS, youtubeId } from "@/lib/videos";

const Videos = () => {
  useSEO(
    "Videos for Parents | Miss Pam Teaches",
    "New reading, writing and math videos from Miss Pam on YouTube, Instagram, TikTok, X and Telegram.",
  );
  const shown = PLATFORMS.filter((p) => p.profileUrl || p.videos.length);

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container mx-auto max-w-3xl px-4">
          <header className="py-10">
            <h1 className="text-4xl font-bold leading-tight text-primary md:text-5xl">Videos for parents</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Short lessons and ideas for helping your child with reading, writing and math.
            </p>
          </header>

          {shown.length === 0 && <p className="text-lg text-slate-600">New videos are coming soon.</p>}

          {shown.map((p) => (
            <section key={p.id} id={p.id} className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-primary md:text-3xl">{p.name}</h2>
                {p.profileUrl && (
                  <a
                    href={p.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    Follow on {p.name}
                  </a>
                )}
              </div>
              {p.note && <p className="mt-2 text-lg text-slate-600">{p.note}</p>}
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {p.videos.map((v) => {
                  const id = p.id === "youtube" ? youtubeId(v.url) : null;
                  return (
                    <li key={v.url} className="rounded-2xl border border-slate-200 p-4">
                      {id && (
                        <iframe
                          className="mb-3 aspect-video w-full rounded-lg"
                          src={`https://www.youtube-nocookie.com/embed/${id}`}
                          title={v.title}
                          loading="lazy"
                          allowFullScreen
                        />
                      )}
                      <a href={v.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">
                        {v.title}
                      </a>
                      <p className="mt-1 text-sm text-slate-500">
                        {new Date(`${v.date}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Videos;
