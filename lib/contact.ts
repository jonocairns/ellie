import type { ContactDetails } from "@/components/contact/contact-buttons";

/**
 * Ellie's contact details, for the component library's contact examples.
 * TEMPORARY: from M4 the contact band reads them from the site settings
 * (which need a phone field first; ask Ellie).
 */
export const sampleContactDetails: ContactDetails = {
  email: "elizabeth.h.earle@gmail.com",
  phone: "+64 21 866629",
  linkedIn: {
    url: "https://www.linkedin.com/in/ellieearleonlinkedin/",
    handle: "ellieearleonlinkedin",
  },
};
