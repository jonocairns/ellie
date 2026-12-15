import "server-only";

import { createReader } from "@keystatic/core/reader";

import type { ContactDetails } from "@/components/contact/contact-buttons";
import keystaticConfig from "@/keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

export async function getSiteSettings() {
  const settings = await reader.singletons.siteSettings.read();
  if (!settings) {
    throw new Error(
      "Missing site settings at content/settings/site/index.json. Run /keystatic to create them.",
    );
  }
  return settings;
}

/**
 * Ellie's email, phone and LinkedIn for the contact buttons, from the
 * site settings. The LinkedIn handle shown in the label is the last part
 * of the address.
 */
export async function getContactDetails(): Promise<ContactDetails> {
  const settings = await getSiteSettings();
  const linkedInUrl = settings.linkedInUrl.trim();
  return {
    email: settings.contactEmail.trim(),
    phone: settings.contactPhone.trim(),
    linkedIn: {
      url: linkedInUrl,
      handle: linkedInUrl.replace(/\/+$/, "").split("/").pop() ?? linkedInUrl,
    },
  };
}

export async function getAboutPage() {
  const about = await reader.singletons.about.read();
  if (!about) {
    throw new Error(
      "Missing about page content at content/pages/about/index.json. Run /keystatic to create it.",
    );
  }
  return about;
}

export async function getHomePage() {
  const home = await reader.singletons.home.read();
  if (!home) {
    throw new Error(
      "Missing home page content at content/pages/home/index.json. Run /keystatic to create it.",
    );
  }
  return home;
}

export async function getWorkPage() {
  const work = await reader.singletons.work.read();
  if (!work) {
    throw new Error(
      "Missing work page content at content/pages/work/index.json. Run /keystatic to create it.",
    );
  }
  return work;
}

export async function getCaseStudies() {
  const slugs = await reader.collections.caseStudies.list();
  const entries = await Promise.all(
    slugs.map(async (slug) => {
      const entry = await reader.collections.caseStudies.read(slug);
      return entry ? { slug, ...entry } : null;
    }),
  );
  return entries.filter(<T>(entry: T | null): entry is T => entry !== null);
}

export async function getCaseStudy(slug: string) {
  const entry = await reader.collections.caseStudies.read(slug);
  return entry ? { slug, ...entry } : null;
}

export async function listCaseStudySlugs() {
  return reader.collections.caseStudies.list();
}

/** Every testimonial, in the order of their files. */
export async function getTestimonials() {
  const slugs = await reader.collections.testimonials.list();
  const entries = await Promise.all(
    slugs.map((slug) => reader.collections.testimonials.read(slug)),
  );
  return entries.filter(<T>(entry: T | null): entry is T => entry !== null);
}

export async function getFeaturedTestimonials() {
  const slugs = await reader.collections.testimonials.list();
  const entries = await Promise.all(
    slugs.map(async (slug) => {
      const entry = await reader.collections.testimonials.read(slug);
      return entry ? { slug, ...entry } : null;
    }),
  );
  return entries
    .filter(<T>(entry: T | null): entry is T => entry !== null)
    .filter((entry) => entry.featured);
}
