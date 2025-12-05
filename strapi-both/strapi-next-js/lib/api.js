const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export async function getBlogs(locale = "en") {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(
      `${STRAPI_URL}/api/blogs?locale=${locale}&populate=*&sort=createdAt:desc`,
      {
        cache: "no-store",
        signal: controller.signal,
      }
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    const blogs = data.data || [];
    return blogs.map((blog) => {
      if (blog.attributes) {
        return {
          id: blog.id,
          documentId: blog.documentId,
          ...blog.attributes,
        };
      }
      return blog;
    });
  } catch (error) {
    return [];
  }
}

export async function getBlogByBlogId(blogId, locale = "en") {
  try {
    const url = `${STRAPI_URL}/api/blogs?filters[blog_id][$eq]=${encodeURIComponent(
      blogId
    )}&locale=${locale}&populate=*`;

    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (data.data && data.data.length > 0) {
      const blog = data.data[0];
      if (blog.attributes) {
        return {
          id: blog.id,
          documentId: blog.documentId,
          ...blog.attributes,
        };
      }
      return blog;
    }

    return null;
  } catch (error) {
    return null;
  }
}

export async function getPage(locale = "en") {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/page?populate=*&locale=${locale}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (data.data) {
      if (data.data) {
        return {
          id: data.data.id,
          ...data.data,
        };
      }
      return data.data;
    }

    return null;
  } catch (error) {
    return null;
  }
}

export function getStrapiImageUrl(media, size = "large") {
  if (!media) return null;

  let image = null;

  if (Array.isArray(media)) {
    if (media.length === 0) return null;
    image = media[0];
  } else if (media.data) {
    if (Array.isArray(media.data)) {
      if (media.data.length === 0) return null;
      image = media.data[0];
    } else {
      image = media.data;
    }
  } else if (media.url) {
    image = media;
  } else {
    return null;
  }

  if (!image || !image.url) return null;

  let url = image.url;

  if (size !== "original" && image.formats && image.formats[size]) {
    url = image.formats[size].url;
  }

  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}
