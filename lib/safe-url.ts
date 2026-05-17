const EMAIL_ADDRESS = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function hasControlCharacters(value: string) {
  return Array.from(value).some((character) => {
    const codePoint = character.codePointAt(0);
    return codePoint !== undefined && (codePoint < 32 || codePoint === 127);
  });
}

export function safeInternalHref(value: string | null | undefined) {
  const href = value?.trim();
  if (!href) return null;
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  if (href.includes("\\") || hasControlCharacters(href)) return null;
  return href;
}

export function safeEmailAddress(value: string | null | undefined) {
  const email = value?.trim();
  if (!email || hasControlCharacters(email) || !EMAIL_ADDRESS.test(email)) {
    return null;
  }
  return email;
}

export function safeMailtoHref(value: string | null | undefined) {
  const email = safeEmailAddress(value);
  return email ? `mailto:${email}` : null;
}

export function safeLinkedInHref(value: string | null | undefined) {
  const href = value?.trim();
  if (!href || hasControlCharacters(href)) return null;

  try {
    const url = new URL(href);
    const hostname = url.hostname.toLowerCase();
    if (url.protocol !== "https:") return null;
    if (hostname !== "linkedin.com" && !hostname.endsWith(".linkedin.com")) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}
