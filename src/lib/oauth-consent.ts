import { supabase } from "@/integrations/supabase/client";

// Local shape for the SDK's beta OAuth namespace, without raw HTTP calls.
export type AuthorizationDetails = {
  client?: { name?: string; client_name?: string; redirect_uri?: string };
  redirect_uri?: string;
  scope?: string;
  redirect_url?: string;
  redirect_to?: string;
};
type Result = { data: AuthorizationDetails | null; error: { message: string } | null };
type OAuthSDK = {
  getAuthorizationDetails(id: string): Promise<Result>;
  approveAuthorization(id: string): Promise<Result>;
  denyAuthorization(id: string): Promise<Result>;
};
export const oauth = (supabase.auth as unknown as { oauth: OAuthSDK }).oauth;

export function authorizationRedirect(details: AuthorizationDetails | null): string | null {
  const value = details?.redirect_url ?? details?.redirect_to;
  if (!value) return null;
  try {
    const url = new URL(value);
    // Only provider-returned redirects are accepted; reject executable schemes.
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) return null;
    return url.href;
  } catch { return null; }
}