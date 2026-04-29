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
  if (u.startsWith("https://") || u.startsWith("http://")) {
    try {
      const parsed = new URL(u);
      const pathname = parsed.pathname.toLowerCase();
      const hasImageExtension = /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(pathname);
      const hasImageQueryHint = /(format|fm|ext)=((png|jpe?g|webp|gif|svg|avif))/i.test(parsed.search);
      return hasImageExtension || hasImageQueryHint;
    } catch {
      return false;
    }
  }
  if (u.startsWith("/uploads/") && !u.includes("..") && u.length < 512) return true;
  return false;
}
