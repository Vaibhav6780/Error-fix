// studio/deskStructure.js
export const myStructure = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().title("Posts").schemaType("post").child(S.documentTypeList("post")),
      S.divider(),
      S.listItem().title("Authors").schemaType("author").child(S.documentTypeList("author")),
      S.listItem().title("Site settings").schemaType("siteSettings").child(S.documentTypeList("siteSettings"))
    ]);
