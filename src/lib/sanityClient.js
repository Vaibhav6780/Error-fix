import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "qi6n3yzs",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});
