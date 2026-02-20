import Link from "next/link";

const data = await fetch("http://localhost:1337/api/articles?populate=*");
const response = await data.json();

const Blog = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-5xl space-y-8">
        {response.data &&
          response.data.map((dt: any) => (
            <article
              key={dt.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {/* Title */}
              <h1 className="mb-2 text-2xl font-bold text-gray-900">
                <Link href={`/blogpost/${dt.slug}`}>{dt.title}</Link>
              </h1>

              {/* Meta */}
              <div className="mb-4 flex items-center gap-4 text-sm text-gray-500">
                <span>{dt.slug}</span>
                <span>•</span>
                <span>{new Date(dt.createdAt).toLocaleDateString()}</span>
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed">{dt.description}</p>
            </article>
          ))}
      </div>
    </div>
  );
};

export default Blog;
