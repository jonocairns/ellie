export function isKeystaticEnabled() {
  return (
    process.env.NODE_ENV !== "production" || process.env.ENABLE_KEYSTATIC === "true"
  );
}
