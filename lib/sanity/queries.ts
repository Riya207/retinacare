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

// Pricing queries
export const pricingPackagesQuery = groq`
  *[_type == "pricingPackage"] | order(order asc) {
    _id,
    name,
    slug,
    description,
    price,
    priceLabel,
    isPopular,
    features,
    order
  }
`;

export const addonsQuery = groq`
  *[_type == "addon"] | order(order asc) {
    _id,
    name,
    description,
    isIncluded,
    order
  }
`;

// Feature queries
export const featuresQuery = groq`
  *[_type == "feature"] | order(order asc) {
    _id,
    title,
    description,
    iconName,
    order
  }
`;

// Equipment queries
export const equipmentQuery = groq`
  *[_type == "equipment"] | order(order asc) {
    _id,
    title,
    description,
    image,
    features,
    isHighlighted,
    highlightText,
    order
  }
`;
