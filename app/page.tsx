import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          {/* Text */}
          <div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Thoughts, Tutorials & <br />
              <span className="text-gray-600">Developer Insights</span>
            </h1>

            <p className="mb-8 max-w-xl text-lg text-gray-600">
              I write about web development, performance, architecture, and
              real-world lessons learned while building modern applications.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                Read the Blog
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                About Me
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <Image
              src="/hero.png"
              alt="Developer illustration"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            What you’ll find here
          </h2>
          <p className="mt-4 text-gray-600">
            Practical content focused on building and shipping better software.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              Tutorials
            </h3>
            <p className="text-gray-600">
              Step-by-step guides on modern tools like Next.js, React, and
              Tailwind.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              Deep Dives
            </h3>
            <p className="text-gray-600">
              Architecture decisions, performance tuning, and real-world
              trade-offs.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              Opinions
            </h3>
            <p className="text-gray-600">
              Thoughts on the ecosystem, best practices, and lessons learned.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold text-white">
            Start reading the latest posts
          </h2>
          <p className="mb-8 text-gray-400">
            New articles added regularly. No fluff, just useful content.
          </p>
          <Link
            href="/blog"
            className="inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            Browse Blogs →
          </Link>
        </div>
      </section>
    </main>
  );
}
