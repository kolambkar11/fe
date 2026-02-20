"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

type Article = {
  id: number;
  title: string;
  slug: string;
  description: string;
  author?: { name: string };
  blocks?: any[];
};

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params); // ✅ FIX

  const [article, setArticle] = useState<Article | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch single article by slug
  const fetchArticle = async () => {
    const url = `http://localhost:1337/api/articles?filters[slug][$eq]=${slug}&status=published&locale=en&populate=*`;

    const res = await fetch(url, { cache: "no-store" });
    const json = await res.json();

    const data = json?.data?.[0];
    if (data) {
      setArticle(data);
      document.title = `${data.title} | Kolambkar's Developer Portfolio`;
    }
  };

  // Fetch related posts
  const fetchRelatedPosts = async () => {
    const url = `http://localhost:1337/api/articles?populate=*`;
    const res = await fetch(url, { cache: "no-store" });
    const json = await res.json();
    setRelatedPosts(json?.data ?? []);
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchArticle(), fetchRelatedPosts()]);
      setLoading(false);
    };

    init();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-500">
        Article not found.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-5xl px-4">
        {/* Title */}
        <h1 className="mb-4 text-center text-4xl font-bold text-gray-800">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="mb-8 text-center text-gray-600">
          <p className="font-medium">
            Written by {article.author?.name ?? "Admin"}
          </p>
          <p>Published on October 6, 2024</p>
        </div>

        {/* Content */}
        <section className="rounded-lg bg-white p-6 shadow-lg">
          {article.blocks?.map((block: any) => {
            switch (block.__component) {
              case "shared.rich-text":
                return (
                  <div
                    key={block.id}
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: block.body }}
                  />
                );

              case "shared.quote":
                return (
                  <blockquote
                    key={block.id}
                    className="my-6 border-l-4 border-gray-300 pl-4 italic text-gray-700"
                  >
                    <p>{block.body}</p>
                    <cite className="mt-2 block text-sm text-gray-500">
                      — {block.title}
                    </cite>
                  </blockquote>
                );

              case "shared.slider":
                return (
                  <div
                    key={block.id}
                    className="my-6 rounded bg-gray-50 p-4 text-center text-gray-500"
                  >
                    Slider component goes here
                  </div>
                );

              default:
                return null;
            }
          })}
        </section>

        {/* Related Posts */}
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-semibold text-gray-800">
            Related Posts
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((post) => (
              <Link href={`/blogpost/${post.slug}`} key={post.id}>
                <article className="cursor-pointer rounded-lg bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {post.description?.split(" ").slice(0, 18).join(" ")}…
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
