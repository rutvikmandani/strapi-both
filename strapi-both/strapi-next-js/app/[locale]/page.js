import { getBlogs, getPage } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { getStrapiImageUrl } from "@/lib/api";
import { ArrowRight, Calendar, BookOpen } from "lucide-react";

export default async function HomePage({ params }) {
  const { locale } = await params;
  const pageData = await getPage(locale);
  const blogs = await getBlogs(locale);

  const t = {
    home: {
      title: pageData?.title,
      subtitle: pageData?.subText,
      readMore: pageData?.readMore,
      noBlogs: pageData?.noBlogs,
    },
  };

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/2 via-primary/1 to-primary/2" />
        <div className="container relative mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/60 backdrop-blur-md px-4 py-2 text-sm shadow-sm">
              <BookOpen className="h-4 w-4 text-primary/70" />
              <span className="text-muted-foreground">Discover Stories</span>
            </div>
            <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {t.home.title}
              </span>
            </h1>
            <p className="text-xl text-muted-foreground md:text-2xl">
              {t.home.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        {blogs.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/10 bg-muted/20">
            <div className="text-center">
              <BookOpen className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
              <p className="text-lg font-medium text-muted-foreground">
                {t.home.noBlogs}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => {
              const imageUrl = getStrapiImageUrl(blog?.blog_image, 'medium');
              const blogId = blog.blog_id;
              const title = blog?.title || "Untitled";
              const description = blog?.description
                ? typeof blog.description === "string"
                  ? blog.description.replace(/<[^>]*>/g, "").substring(0, 120)
                  : "Read more..."
                : "No description available";

              return (
                <Link
                  key={blogId}
                  href={`/${locale}/blog/${blogId}`}
                  className="group"
                >
                  <Card className="h-full overflow-hidden border-2 border-primary/5 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 bg-background/50 backdrop-blur-sm">
                    {imageUrl && (
                      <div className="relative h-56 w-full overflow-hidden bg-muted">
                        <img
                          src={imageUrl}
                          alt={title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </div>
                    )}
                    <CardHeader className="space-y-3">
                      {blog?.create_date && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          <time>
                            {new Date(blog.create_date).toLocaleDateString(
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
                      <CardTitle className="line-clamp-2 text-xl transition-colors group-hover:text-primary">
                        {title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                      <Button
                        variant="outline"
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        {t.home.readMore}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
