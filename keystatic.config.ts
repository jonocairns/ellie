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

export default config({
  storage: { kind: "local" },
  ui: {
    brand: {
      name: "Ellie Earle portfolio",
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
      entryLayout: "content",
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
        body: fields.markdoc({
          label: "Body",
        }),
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
