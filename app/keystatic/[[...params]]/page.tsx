export default async function KeystaticPage() {
  const { default: KeystaticApp } = await import("../keystatic-app");
  return <KeystaticApp />;
}
