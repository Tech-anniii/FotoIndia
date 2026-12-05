const SERVICE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidServiceSlug(value: unknown): value is string {
  return typeof value === "string" && SERVICE_SLUG_PATTERN.test(value);
}

export function getServicePath(value: unknown): string | null {
  return isValidServiceSlug(value) ? `/${value}` : null;
}

export function assertValidServiceSlug(value: unknown): asserts value is string {
  if (!isValidServiceSlug(value)) {
    throw new Error(
      "Use lowercase letters and numbers separated by single hyphens.",
    );
  }
}
