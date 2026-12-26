export function isConfigured(value: string | undefined | null): value is string {
  if (!value) {
    return false;
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return false;
  }

  return !/^todo\b/i.test(trimmed);
}

export function cleanText(value: string | undefined | null): string | undefined {
  return isConfigured(value) ? value.trim() : undefined;
}

export function cleanList(values: string[] | undefined | null): string[] {
  if (!values || values.length === 0) {
    return [];
  }

  return values
    .map((item) => cleanText(item))
    .filter((item): item is string => item !== undefined);
}

export function formatEmailHref(email: string): string {
  const trimmed = email.trim();
  return trimmed.startsWith("mailto:") ? trimmed : `mailto:${trimmed}`;
}
