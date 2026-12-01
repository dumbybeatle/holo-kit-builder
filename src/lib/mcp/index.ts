import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listBlogPosts from "./tools/list-blog-posts";
import readBlogPost from "./tools/read-blog-post";
import listMarketingPlans from "./tools/list-marketing-plans";

const projectRef = import.meta.env['VITE_SUPABASE_PROJECT_ID'] ?? "project-ref-unset";

export default defineMcp({
  name: "restaurant-kit",
  title: "Restaurant Kit",
  version: "0.1.0",
  instructions: "Instrumente numai pentru citire: articole publice de marketing HoReCa și compararea pachetelor. Nu inițiază plăți și nu accesează comentarii, clienți sau date personale. Folosește lista de articole înainte de a cere un slug.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
    requireOAuthClientClaim: true,
  }),
  tools: [listBlogPosts, readBlogPost, listMarketingPlans],
});