
import { createSchema } from "sanity";
import author from "./author";
import category from "./category";
import post from "./post";
import siteSettings from "./siteSettings";
import tag from "./tag";

export const schemaTypes = [
  author,
  category,
  post,
  siteSettings,
  tag,
];

// Default export for Sanity's createSchema API
export default createSchema({
  name: "default",
  types: schemaTypes,
});
