import {
  getBlogByBlogId,
  getBlogs,
  getStrapiImageUrl,
  getPage,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import ShareButton from "@/components/ShareButton";

export async function generateStaticParams() {
  const blogs = await getBlogs("en");
  return blogs.map((blog) => ({
    blog_id: blog.blog_id || blog.id.toString(),
  }));
}

export default async function BlogDetailPage({ params }) {
  const { locale, blog_id } = await params;

  const pageData = await getPage(locale);

  const t = {
    backToBlogs: pageData?.blog[0]?.backToBlogs,
    publishedOn: pageData?.blog[0]?.publishedOn,
    share: pageData?.blog[0]?.share,
    readTime: pageData?.blog[0]?.readTime,
  };

  const blog = await getBlogByBlogId(blog_id, locale);

  if (!blog) {
    notFound();
  }

  const imageUrl = getStrapiImageUrl(blog?.blog_image);
  const title = blog?.title;
  let description = blog?.description;
  const createDate = blog?.create_date;

  if (Array.isArray(description)) {
    description = description
      .map((block) => {
        if (typeof block === "string") return block;
        if (block?.children) {
          return block.children.map((child) => child?.text || "").join(" ");
        }
        return JSON.stringify(block);
      })
      .join("\n\n");
  }

  const wordCount =
    typeof description === "string"
      ? description.replace(/<[^>]*>/g, "").split(/\s+/).length
      : 0;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <article className="min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Link href={`/${locale}`}>
          <Button
            variant="ghost"
            className="mb-8 group transition-all hover:translate-x-[-4px]"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-[-2px]" />
            {t.backToBlogs}
          </Button>
        </Link>

        {imageUrl && (
          <div className="relative mb-12 h-[400px] w-full overflow-hidden rounded-2xl border-2 shadow-2xl md:h-[500px]">
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>
        )}

        <header className="mb-8 space-y-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 border-b pb-6">
            {createDate && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <time>
                  {new Date(createDate).toLocaleDateString(
                    locale === "hi" ? "hi-IN" : "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </time>
              </div>
            )}
            {readingTime > 0 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>
                  {readingTime} {t.readTime}
                </span>
              </div>
            )}
            <div className="ml-auto">
              <ShareButton text={t.share} />
            </div>
          </div>
        </header>

        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:font-semibold prose-img:rounded-xl prose-img:shadow-lg">
          {typeof description === "string" ? (
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          ) : (
            <div className="rounded-lg border bg-muted/50 p-6">
              <p className="text-muted-foreground">
                {JSON.stringify(description, null, 2)}
              </p>
            </div>
          )}
        </div>

        <div className="mt-16 flex justify-center border-t pt-8">
          <Link href={`/${locale}`}>
            <Button variant="outline" size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              {t.backToBlogs}
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
