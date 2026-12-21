/** Only allow internal paths as post-auth redirect targets (audit P1 #9). */
export function safeRedirectPath(next: string | null | undefined): string {
  if (!next) return "/dashboard";
  // Must be a single-slash internal path; reject protocol-relative (//host),
  // backslash tricks, and anything containing a scheme or @ authority.
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("@")) {
    return "/dashboard";
  }
  return next;
}
