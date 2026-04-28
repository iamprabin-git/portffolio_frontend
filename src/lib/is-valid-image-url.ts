/** Safe for next/image remote src: must be absolute http(s) URL. */
export function isValidRemoteImageUrl(url: string | undefined | null): url is string {
  if (url == null || typeof url !== "string") return false;
  const u = url.trim();
  if (!u) return false;
  return u.startsWith("https://") || u.startsWith("http://");
}

/**
 * Use for next/image `src`: remote http(s) or same-site upload path `/uploads/...`.
 */
export function isValidImageSrc(url: string | undefined | null): url is string {
  if (url == null || typeof url !== "string") return false;
  const u = url.trim();
  if (!u) return false;
  if (u.startsWith("https://") || u.startsWith("http://")) return true;
  if (u.startsWith("/uploads/") && !u.includes("..") && u.length < 512) return true;
  return false;
}
