// studio/schemaTypes/author.js
export default {
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() },
    { name: "bio", title: "Bio", type: "array", of: [{ type: "block" }] },
    { name: "avatar", title: "Avatar", type: "image", options: { hotspot: true } },
    {
      name: "social",
      title: "Social links",
      type: "object",
      fields: [
        { name: "instagram", title: "Instagram", type: "url" },
        { name: "website", title: "Website", type: "url" }
      ]
    }
  ],
  preview: {
    select: { title: "name", media: "avatar" }
  }
};
