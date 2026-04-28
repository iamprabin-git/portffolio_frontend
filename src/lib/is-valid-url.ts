export function isValidHref(value: string | null | undefined): value is string {
  if (typeof value !== "string") {
    return false;
  }

  const href = value.trim();
  if (!href) {
    return false;
  }

  if (
    href.startsWith("/") ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return true;
  }

  try {
    const url = new URL(href);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isExternalHttpHref(value: string | null | undefined): value is string {
  if (!isValidHref(value)) {
    return false;
  }
  return value.startsWith("http://") || value.startsWith("https://");
}
