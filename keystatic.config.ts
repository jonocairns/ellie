import { collection, config, fields, singleton } from "@keystatic/core";

const ogImageField = fields.image({
  label: "Open Graph image",
  description: "Optional override of the route-level social preview. 1200×630 PNG/JPG.",
  directory: "public/og",
  publicPath: "/og/",
});

const seoFields = {
  seoTitle: fields.text({
    label: "SEO title",
    description: "Used as the document title and meta title. Falls back to page title.",
  }),
  seoDescription: fields.text({
    label: "SEO description",
    description: "Meta description and default Open Graph description.",
    multiline: true,
  }),
  ogTitle: fields.text({
    label: "Open Graph title (override)",
    description: "Leave blank to reuse the SEO title.",
  }),
  ogDescription: fields.text({
    label: "Open Graph description (override)",
    description: "Leave blank to reuse the SEO description.",
    multiline: true,
  }),
  ogImage: ogImageField,
};

const contentBlocks = fields.blocks(
  {
    section: {
      label: "Text section",
      itemLabel: (item) => item.fields.title.value,
      schema: fields.object({
        eyebrow: fields.text({ label: "Eyebrow" }),
        title: fields.text({
          label: "Title",
          validation: { length: { min: 1 } },
        }),
        body: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Body paragraphs",
          validation: { length: { min: 1 } },
        }),
      }),
    },
    theme: {
      label: "Theme section",
      itemLabel: (item) => item.fields.title.value,
      schema: fields.object({
        eyebrow: fields.text({ label: "Eyebrow" }),
        title: fields.text({
          label: "Title",
          validation: { length: { min: 1 } },
        }),
        body: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Body paragraphs",
          validation: { length: { min: 1 } },
        }),
        proof: fields.array(fields.text({ label: "Proof point", multiline: true }), {
          label: "Proof points",
        }),
      }),
    },
    proofStrip: {
      label: "Proof strip",
      itemLabel: (item) => item.fields.title.value,
      schema: fields.object({
        title: fields.text({
          label: "Title",
          validation: { length: { min: 1 } },
        }),
        items: fields.array(
          fields.object({
            label: fields.text({
              label: "Label",
              validation: { length: { min: 1 } },
            }),
            copy: fields.text({
              label: "Copy",
              multiline: true,
              validation: { length: { min: 1 } },
            }),
          }),
          {
            label: "Items",
            itemLabel: (item) => item.fields.label.value,
            validation: { length: { min: 1 } },
          },
        ),
      }),
    },
    artifact: {
      label: "Artifact image",
      itemLabel: (item) => item.fields.title.value,
      schema: fields.object({
        title: fields.text({
          label: "Title",
          validation: { length: { min: 1 } },
        }),
        image: fields.image({
          label: "Image",
          directory: "public/assets",
          publicPath: "/assets/",
        }),
        imageAlt: fields.text({
          label: "Image alt text",
          description: "Required when an image is set.",
          multiline: true,
        }),
        caption: fields.text({
          label: "Caption",
          multiline: true,
        }),
        width: fields.integer({
          label: "Image width",
          description:
            "Pixel width used to preserve the image aspect ratio in layouts.",
          validation: { min: 1 },
        }),
        height: fields.integer({
          label: "Image height",
          description:
            "Pixel height used to preserve the image aspect ratio in layouts.",
          validation: { min: 1 },
        }),
        size: fields.select({
          label: "Display size",
          defaultValue: "medium",
          options: [
            { label: "Medium", value: "medium" },
            { label: "Large", value: "large" },
            { label: "Full", value: "full" },
          ],
        }),
      }),
    },
  },
  {
    label: "Content blocks",
    description:
      "Ordered case study sections. Add text, proof, and artifact image blocks here to control the page narrative and image placement.",
  },
);

export default config({
  storage: {
    kind: "github",
    repo: "jonocairns/ellie",
  },
  ui: {
    brand: {
      name: "Ellie Earle",
    },
  },
  singletons: {
    siteSettings: singleton({
      label: "Site settings",
      path: "content/settings/site/",
      format: { data: "json" },
      schema: {
        siteName: fields.text({
          label: "Site name",
          validation: { length: { min: 1 } },
        }),
        siteUrl: fields.text({
          label: "Canonical site URL",
          description: "Used for canonical URLs and absolute social previews.",
          validation: { length: { min: 1 } },
        }),
        contactEmail: fields.text({
          label: "Contact email",
          validation: { length: { min: 1 } },
        }),
        contactPhone: fields.text({
          label: "Contact phone",
          description:
            "As it should appear, e.g. +64 21 866629. The call link drops the spaces.",
        }),
        linkedInUrl: fields.text({
          label: "LinkedIn URL",
        }),
        cvPath: fields.text({
          label: "CV file path",
          description:
            "Path under /public, e.g. /ellie-earle-cv.pdf. Set once the CV is hosted on the domain.",
        }),
        defaultOgImage: fields.image({
          label: "Default Open Graph image",
          description: "Used when a page does not specify its own preview image.",
          directory: "public/og",
          publicPath: "/og/",
        }),
      },
    }),
    home: singleton({
      label: "Homepage",
      path: "content/pages/home/",
      format: { data: "json" },
      schema: {
        eyebrow: fields.text({ label: "Eyebrow" }),
        headline: fields.text({
          label: "Headline",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        intro: fields.text({
          label: "Intro paragraph",
          multiline: true,
        }),
        primaryCtaLabel: fields.text({ label: "Primary CTA label" }),
        primaryCtaHref: fields.text({ label: "Primary CTA href" }),
        secondaryCtaLabel: fields.text({ label: "Secondary CTA label" }),
        secondaryCtaHref: fields.text({ label: "Secondary CTA href" }),
        featuredCaseStudies: fields.multiRelationship({
          label: "Featured case studies",
          collection: "caseStudies",
          description: "Ordered list shown in the homepage selected work section.",
        }),
        selectedWorkEyebrow: fields.text({ label: "Selected work eyebrow" }),
        selectedWorkTitle: fields.text({ label: "Selected work title" }),
        selectedWorkDescription: fields.text({
          label: "Selected work description",
          multiline: true,
        }),
        testimonialsEyebrow: fields.text({ label: "Testimonials eyebrow" }),
        testimonialsTitle: fields.text({ label: "Testimonials title" }),
        testimonialsDescription: fields.text({
          label: "Testimonials description",
          multiline: true,
        }),
        contactEyebrow: fields.text({ label: "Contact eyebrow" }),
        contactTitle: fields.text({ label: "Contact title" }),
        contactDescription: fields.text({
          label: "Contact description",
          multiline: true,
        }),
        ...seoFields,
      },
    }),
    work: singleton({
      label: "Work page",
      path: "content/pages/work/",
      format: { data: "json" },
      schema: {
        eyebrow: fields.text({ label: "Eyebrow" }),
        title: fields.text({
          label: "Page title",
          validation: { length: { min: 1 } },
        }),
        description: fields.text({
          label: "Intro description",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        earlierEyebrow: fields.text({ label: "Earlier work eyebrow" }),
        earlierTitle: fields.text({ label: "Earlier work title" }),
        earlierDescription: fields.text({
          label: "Earlier work description",
          multiline: true,
        }),
        ...seoFields,
      },
    }),
    about: singleton({
      label: "About page",
      path: "content/pages/about/",
      format: { data: "json" },
      schema: {
        eyebrow: fields.text({ label: "Eyebrow" }),
        title: fields.text({
          label: "Page title",
          validation: { length: { min: 1 } },
        }),
        intro: fields.text({
          label: "Intro paragraph",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        portraitImage: fields.image({
          label: "Portrait image",
          directory: "public/assets",
          publicPath: "/assets/",
        }),
        portraitImageAlt: fields.text({
          label: "Portrait image alt text",
          description: "Required when a portrait image is set.",
        }),
        principles: fields.array(
          fields.object({
            heading: fields.text({
              label: "Heading",
              validation: { length: { min: 1 } },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { length: { min: 1 } },
            }),
          }),
          {
            label: "Principles",
            itemLabel: (item) => item.fields.heading.value,
          },
        ),
        goodFitHeading: fields.text({ label: "Good fit heading" }),
        goodFitItems: fields.array(fields.text({ label: "Item", multiline: true }), {
          label: "Good fit items",
        }),
        bioEyebrow: fields.text({ label: "Bio eyebrow" }),
        bioTitle: fields.text({ label: "Bio title" }),
        bioBody: fields.array(fields.text({ label: "Paragraph", multiline: true }), {
          label: "Bio paragraphs",
        }),
        workingStyleEyebrow: fields.text({ label: "Working style eyebrow" }),
        workingStyleTitle: fields.text({ label: "Working style title" }),
        workingStyleDescription: fields.text({
          label: "Working style description",
          multiline: true,
        }),
        proofEyebrow: fields.text({ label: "Proof eyebrow" }),
        proofTitle: fields.text({ label: "Proof title" }),
        proofDescription: fields.text({
          label: "Proof description",
          multiline: true,
        }),
        proofCards: fields.array(
          fields.object({
            heading: fields.text({
              label: "Heading",
              validation: { length: { min: 1 } },
            }),
            body: fields.text({
              label: "Body",
              multiline: true,
              validation: { length: { min: 1 } },
            }),
          }),
          {
            label: "Proof cards",
            itemLabel: (item) => item.fields.heading.value,
          },
        ),
        contactEyebrow: fields.text({ label: "Contact eyebrow" }),
        contactTitle: fields.text({ label: "Contact title" }),
        contactDescription: fields.text({
          label: "Contact description",
          multiline: true,
        }),
        relatedWorkEyebrow: fields.text({ label: "Related work eyebrow" }),
        relatedWorkTitle: fields.text({ label: "Related work title" }),
        relatedWorkDescription: fields.text({
          label: "Related work description",
          multiline: true,
        }),
        relatedCaseStudies: fields.multiRelationship({
          label: "Related case studies",
          collection: "caseStudies",
        }),
        ctaLabel: fields.text({ label: "CTA label" }),
        ctaHref: fields.text({ label: "CTA href" }),
        ...seoFields,
      },
    }),
  },
  collections: {
    caseStudies: collection({
      label: "Case studies",
      path: "content/case-studies/*",
      slugField: "title",
      format: { contentField: "body" },
      entryLayout: "form",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { length: { min: 1 } },
          },
          slug: {
            description: "Used in the URL: /work/{slug}.",
          },
        }),
        summary: fields.text({
          label: "Summary",
          description: "One- or two-sentence pitch shown on /work and case study hero.",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        company: fields.text({ label: "Company" }),
        companyLogo: fields.image({
          label: "Company logo",
          description:
            "Square logo shown as a circular badge on home/work cards. Use a transparent SVG or PNG.",
          directory: "public/assets/logos",
          publicPath: "/assets/logos/",
        }),
        companyLogoAlt: fields.text({
          label: "Company logo alt text",
          description: "Required when a company logo is set.",
        }),
        role: fields.text({ label: "Role" }),
        period: fields.text({
          label: "Period",
          description: "e.g. 2022–2024.",
        }),
        workGroup: fields.select({
          label: "Work index group",
          defaultValue: "featured",
          options: [
            { label: "Featured", value: "featured" },
            { label: "Earlier", value: "earlier" },
          ],
        }),
        sortOrder: fields.integer({
          label: "Sort order",
          description:
            "Lower numbers appear first in work index and case study navigation.",
          defaultValue: 100,
          validation: { min: 0 },
        }),
        featured: fields.checkbox({
          label: "Featured at launch",
          defaultValue: true,
        }),
        coverImage: fields.image({
          label: "Cover image",
          description: "Used on /work and as a fallback social preview.",
          directory: "public/assets/case-studies",
          publicPath: "/assets/case-studies/",
        }),
        coverImageAlt: fields.text({
          label: "Cover image alt text",
          description: "Required when a cover image is set.",
        }),
        contentBlocks,
        body: fields.emptyContent({ extension: "mdoc" }),
        ...seoFields,
      },
    }),
    testimonials: collection({
      label: "Testimonials",
      path: "content/testimonials/*",
      slugField: "name",
      format: { data: "json" },
      schema: {
        name: fields.slug({
          name: {
            label: "Person name",
            validation: { length: { min: 1 } },
          },
          slug: {
            description: "Stable filename identifier (e.g. charlotte).",
          },
        }),
        role: fields.text({
          label: "Role at the time",
        }),
        quote: fields.text({
          label: "Quote",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        featured: fields.checkbox({
          label: "Show on homepage",
          defaultValue: false,
        }),
      },
    }),
  },
});
