import { groq } from "next-sanity";

export const blogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    author,
    image,
    category,
    readTime,
    publishedAt
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    author,
    image,
    category,
    readTime,
    publishedAt,
    content
  }
`;

export const blogPostSlugsQuery = groq`
  *[_type == "blogPost"] {
    "slug": slug.current
  }
`;
