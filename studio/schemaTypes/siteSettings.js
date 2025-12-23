// studio/schemaTypes/siteSettings.js
export default {
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    { name: "siteTitle", title: "Site title", type: "string" },
    { name: "siteDescription", title: "Site description", type: "text" },
    { name: "logo", title: "Logo", type: "image", options: { hotspot: true } },
    {
      name: "defaultMeta",
      title: "Default meta / SEO",
      type: "object",
      fields: [
        { name: "metaTitle", title: "Default meta title", type: "string" },
        { name: "metaDescription", title: "Default meta description", type: "text" },
      ]
    }
  ],
  preview: {
    select: { title: "siteTitle" }
  }
};
