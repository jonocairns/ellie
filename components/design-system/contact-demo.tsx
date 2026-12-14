import {
  ContactButtons,
  type ContactDetails,
} from "@/components/contact/contact-buttons";

const modes = ["light", "dark"] as const;
const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const;

/**
 * Ellie's contact details. TEMPORARY: from M4 the contact band reads them
 * from the site settings (which need a phone field first).
 */
const details: ContactDetails = {
  email: "elizabeth.h.earle@gmail.com",
  phone: "+64 21 866629",
  linkedIn: {
    url: "https://www.linkedin.com/in/ellieearleonlinkedin/",
    handle: "ellieearleonlinkedin",
  },
};

/**
 * The contact buttons on the contact band, light and dark: each state
 * frozen (hover shows the details label), then a live row to try.
 */
export function ContactDemo() {
  return (
    <div className="grid gap-6 desktop:grid-cols-2">
      {modes.map((mode) => (
        <ul
          className={`${mode} grid gap-8 rounded-large bg-contact-band px-8 pt-8 pb-16`}
          key={mode}
        >
          {states.map(({ name, demo }) => (
            <li className="grid gap-3" key={name}>
              <span className="dark type-small text-foreground">{name}</span>
              <ContactButtons demo={demo} details={details} />
            </li>
          ))}
          <li className="grid gap-3">
            <span className="dark type-small text-foreground">
              Try it: hover, click, Tab, or hold on a phone
            </span>
            <ContactButtons details={details} />
          </li>
        </ul>
      ))}
    </div>
  );
}
