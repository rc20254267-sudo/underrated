import Link from "next/link";

const formats = [
  { name: "Written", text: "Poems set exactly as you break the lines.", soon: false },
  { name: "Visual", text: "Handwritten pages, photographs and typography.", soon: false },
  { name: "Audio", text: "Your voice reading your own words.", soon: false },
  { name: "Video", text: "Performances and recitations.", soon: true },
];

function Wordmark() {
  return (
    <Link href="/" className="font-display text-2xl tracking-tight">
      <span className="relative inline-block">
        Underrated
        <svg
          aria-hidden
          viewBox="0 0 100 6"
          preserveAspectRatio="none"
          className="absolute -bottom-1 left-0 h-[6px] w-full"
        >
          <path d="M1 4 C 25 1, 60 6, 99 2" fill="none" stroke="#F2C14E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 sm:px-10">
      <header className="flex items-center justify-between py-8">
        <Wordmark />
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm text-mist">
          <Link href="/explore" className="hover:text-paper">Explore</Link>
          <Link href="/login" className="rounded-full border border-mist/40 px-4 py-1.5 text-paper hover:border-marigold">
            Sign in
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="py-20 sm:py-28">
          <p className="max-w-[16ch] font-display text-4xl leading-[1.15] sm:text-6xl">
            Nobody clapped when the kettle sang its one note, and you wrote it down anyway.
          </p>
          <svg aria-hidden viewBox="0 0 400 16" preserveAspectRatio="none" className="mt-3 h-4 w-72 sm:w-[26rem]">
            <path
              d="M2 10 C 70 2, 160 14, 240 7 S 360 4, 398 9"
              pathLength={1}
              className="underline-draw"
              fill="none"
              stroke="#F2C14E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-12 max-w-[46ch] text-lg leading-relaxed text-mist">
            Underrated is where poems are read, heard and remembered, starting with the ones nobody has found yet.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/explore" className="rounded-full bg-marigold px-6 py-3 font-medium text-ink hover:bg-paper">
              Start reading
            </Link>
            <Link href="/signup" className="rounded-full border border-mist/40 px-6 py-3 hover:border-marigold">
              Join the community
            </Link>
          </div>
        </section>

        <section aria-labelledby="formats" className="border-t border-dusk py-16">
          <h2 id="formats" className="font-display text-3xl">Four ways to share a poem</h2>
          <p className="mt-3 max-w-[50ch] leading-relaxed text-mist">
            Publish one format or combine them. A written poem can sit beside your own recording.
          </p>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {formats.map((f) => (
              <div key={f.name}>
                <dt className="font-display text-xl">
                  {f.name}
                  {f.soon && <span className="ml-3 text-sm text-marigold">coming soon</span>}
                </dt>
                <dd className="mt-1 leading-relaxed text-mist">{f.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="border-t border-dusk py-8 text-sm text-mist">
        Underrated. A community of words.
      </footer>
    </div>
  );
}
