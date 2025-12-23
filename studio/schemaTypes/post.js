// studio/schemaTypes/post.js
import { format } from "date-fns";

export default {
  name: "post",
  title: "Post",
  type: "document",
  groups: [
    { name: "content", title: "Content" },
    { name: "meta", title: "Meta" }
  ],
  fields: [
    { name: "title", type: "string", title: "Title", validation: (Rule) => Rule.required(), group: "content" },

    // SLUG lives only here
    {
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: {
        source: "title",
        slugify: (input) =>
          input
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, "")
            .slice(0, 96)
      },
      group: "content",
      validation: (Rule) => Rule.required()
    },

    {
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(320),
      group: "content"
    },

    {
      name: "mainImage",
      title: "Main image",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
      group: "content"
    },

    { name: "author", title: "Author", type: "reference", to: [{ type: "author" }], group: "content" },

    // tags as references (optional). If you want simple tag strings, change to array of strings.
    { name: "tags", title: "Tags", type: "array", of: [{ type: "reference", to: [{ type: "tag" }] }], group: "content" },

    {
      name: "body",
      title: "Body",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt text", type: "string" }]
        }
      ],
      group: "content"
    },

    // Meta / SEO group
    { name: "publishedAt", title: "Published at", type: "datetime", group: "meta" },
    { name: "metaTitle", title: "Meta title", type: "string", group: "meta" },
    { name: "metaDescription", title: "Meta description", type: "text", rows: 3, group: "meta" },
    { name: "featured", title: "Featured post", type: "boolean", group: "meta" }
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage"
    },
    prepare(selection) {
      const { title, author } = selection;
      return { title, subtitle: author ? `by ${author}` : "" };
    }
  }
};
