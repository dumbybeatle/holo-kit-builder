import { describe, expect, test } from "bun:test";
import { oauthReturnPath } from "./oauth-return-path";

describe("OAuth local return boundary", () => {
  test("preserves the consent request query and fragment", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc#approval")).toBe("/.lovable/oauth/consent?authorization_id=abc#approval");
  });
  test("rejects external network paths", () => { expect(oauthReturnPath("//outside.invalid/consent")).toBe("/"); });
  test("rejects slash-backslash external redirects", () => { expect(oauthReturnPath("/\\outside.invalid/")).toBe("/"); });
  test("rejects control characters", () => { expect(oauthReturnPath("/login\n?next=x")).toBe("/"); });
  test("rejects absolute URLs", () => { expect(oauthReturnPath("https://outside.invalid/")).toBe("/"); });
  test("canonicalizes local segments without decoding twice", () => { expect(oauthReturnPath("/blog/../login?next=%2Fblog")).toBe("/login?next=%2Fblog"); });
});