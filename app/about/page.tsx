import Image from "next/image";

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            About Me
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            I’m a developer who enjoys building clean, scalable web applications
            and sharing what I learn along the way.
          </p>
        </header>

        {/* Content */}
        <section className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Image */}
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-gray-200">
            <Image
              src="/profile.jpg"
              alt="Profile photo"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Hi, I’m Kolambkar 👋
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I’m a web developer focused on building modern, performant
                applications using tools like React, Next.js, and Tailwind CSS.
              </p>

              <p>
                I enjoy working on products end-to-end — from architecture and
                APIs to polished user interfaces and smooth user experiences.
              </p>

              <p>
                This blog is where I document lessons learned, write tutorials,
                and share thoughts on the ever-evolving frontend ecosystem.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mt-8">
              <h3 className="mb-3 text-lg font-medium text-gray-900">
                Tech I work with
              </h3>

              <div className="flex flex-wrap gap-3">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "Tailwind CSS",
                  "Node.js",
                  "Strapi",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-gray-100 px-4 py-1.5 text-sm text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-2xl bg-gray-900 px-8 py-12 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Want to read my work?
          </h2>
          <p className="mb-6 text-gray-400">
            Check out my latest blog posts and tutorials.
          </p>

          <a
            href="/blog"
            className="inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            Visit the Blog →
          </a>
        </section>
      </div>
    </main>
  );
};

export default About;
