import { defineField, defineType } from "sanity";

export const pricingPackage = defineType({
  name: "pricingPackage",
  title: "Pricing Package",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Package Name",
      type: "string",
      description: 'e.g., "1 Week Recovery Bundle"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      description: "Price in dollars (e.g., 395)",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "priceLabel",
      title: "Price Label",
      type: "string",
      description: 'Display label (e.g., "$395/bundle")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "string",
      description: 'Short description (e.g., "Perfect for short-term healing needs")',
    }),
    defineField({
      name: "isPopular",
      title: "Most Popular",
      type: "boolean",
      description: "Show the MOST POPULAR badge",
      initialValue: false,
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
      description: "List of features included in this package",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Order in which the package appears (lower = first)",
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "priceLabel",
    },
  },
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});

export const addon = defineType({
  name: "addon",
  title: "Add-on",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Add-on Name",
      type: "string",
      description: 'e.g., "2-Way Adjustable Mirror"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "isIncluded",
      title: "Included in All Packages",
      type: "boolean",
      description: "Whether this add-on is included by default",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: "name",
      included: "isIncluded",
    },
    prepare({ title, included }) {
      return {
        title,
        subtitle: included ? "Included" : "Optional",
      };
    },
  },
});
