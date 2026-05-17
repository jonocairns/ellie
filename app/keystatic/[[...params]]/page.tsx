import { notFound } from "next/navigation";

import { isKeystaticEnabled } from "@/lib/keystatic-access";

export default async function KeystaticPage() {
  if (!isKeystaticEnabled()) {
    notFound();
  }

  const { default: KeystaticApp } = await import("../keystatic-app");
  return <KeystaticApp />;
}
