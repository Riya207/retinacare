import { defineField, defineType } from "sanity";

export const contactSubmission = defineType({
  name: "contactSubmission",
  title: "Contact Submission",
  type: "document",
  description: "Submissions from the contact form",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
      readOnly: true,
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
      readOnly: true,
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      validation: (Rule) => Rule.required(),
      readOnly: true,
    }),
    defineField({
      name: "service",
      title: "Service Needed",
      type: "string",
      options: {
        list: [
          { title: "1 Week Recovery Bundle", value: "1-week" },
          { title: "10 Days Recovery Bundle", value: "10-days" },
          { title: "2 Weeks Recovery Bundle", value: "2-weeks" },
          { title: "Custom Duration", value: "custom" },
          { title: "General Inquiry", value: "general" },
        ],
      },
      readOnly: true,
    }),
    defineField({
      name: "surgeryDate",
      title: "Expected Surgery Date",
      type: "date",
      readOnly: true,
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 5,
      readOnly: true,
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Contacted", value: "contacted" },
          { title: "In Progress", value: "in-progress" },
          { title: "Resolved", value: "resolved" },
        ],
        layout: "radio",
      },
      initialValue: "new",
    }),
    defineField({
      name: "notes",
      title: "Internal Notes",
      type: "text",
      rows: 4,
      description: "Internal notes about this submission (not visible to customer)",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "email",
      status: "status",
      date: "submittedAt",
    },
    prepare({ title, subtitle, status, date }) {
      const statusLabels: Record<string, string> = {
        new: "New",
        contacted: "Contacted",
        "in-progress": "In Progress",
        resolved: "Resolved",
      };
      const formattedDate = date
        ? new Date(date).toLocaleDateString()
        : "No date";
      return {
        title: `${title} - ${statusLabels[status] || status}`,
        subtitle: `${subtitle} | ${formattedDate}`,
      };
    },
  },
  orderings: [
    {
      title: "Newest First",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
    {
      title: "Status",
      name: "statusAsc",
      by: [{ field: "status", direction: "asc" }],
    },
  ],
});
