import { defineField, defineType } from "sanity";

export const feature = defineType({
  name: "feature",
  title: "Feature",
  type: "document",
  description: "Features displayed in the Why Choose Us section",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'e.g., "Medical-Grade Equipment"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "iconName",
      title: "Icon Name",
      type: "string",
      description:
        "Lucide icon name (e.g., ShieldCheck, Sparkles, Truck, Calendar, HeadsetIcon, Heart)",
      options: {
        list: [
          { title: "Shield Check", value: "ShieldCheck" },
          { title: "Sparkles", value: "Sparkles" },
          { title: "Truck", value: "Truck" },
          { title: "Calendar", value: "Calendar" },
          { title: "Headset", value: "HeadsetIcon" },
          { title: "Heart", value: "Heart" },
          { title: "Star", value: "Star" },
          { title: "Check Circle", value: "CheckCircle" },
          { title: "Award", value: "Award" },
          { title: "Clock", value: "Clock" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Order in which the feature appears (lower = first)",
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "iconName",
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

export const equipment = defineType({
  name: "equipment",
  title: "Equipment",
  type: "document",
  description: "Equipment items displayed on the home page",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'e.g., "Face-Down Recovery Chairs"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
      description: "List of features/benefits for this equipment",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "isHighlighted",
      title: "Highlighted",
      type: "boolean",
      description: "Show with a highlighted border/badge",
      initialValue: false,
    }),
    defineField({
      name: "highlightText",
      title: "Highlight Text",
      type: "string",
      description: 'Text for the highlight badge (e.g., "BEST VALUE")',
      hidden: ({ parent }) => !parent?.isHighlighted,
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
      title: "title",
      media: "image",
      highlighted: "isHighlighted",
    },
    prepare({ title, media, highlighted }) {
      return {
        title,
        subtitle: highlighted ? "Highlighted" : "",
        media,
      };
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
