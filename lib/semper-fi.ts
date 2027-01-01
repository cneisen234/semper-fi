// Every fact about the business, each with where it came from:
//   [fb]    his Facebook page, facebook.com/p/Semper-Fi-Chimney-Service-LLC-100083714079524 (read 2026-12-05)
//   [card]  his business card (sent by Chris, 2026-12-05)
//   [post]  his Facebook post of December 2, 2026 (a stove install)
//   [google] his Google Maps listing, maps.google.com/?cid=5799853133178785227 (read 2026-12-05)

export const sf = {
  name: "Semper Fi Chimney Service, LLC", // [fb] [card]
  shortName: "Semper Fi Chimney Service", // [fb]
  mark: "Semper Fi", // the brand's short name, from the business name

  owner: "Patrick Harder", // [card]
  ownerFirst: "Patrick", // [card]
  ownerTitle: "Owner, GySgt USMC Retired", // [card] "Owner/GySgt USMC Retired"

  /** The live address, for the sitemap, robots.txt and share links. Without www it forwards here. */
  siteUrl: "https://www.semperfichimney.com",

  town: "Hillman, Michigan", // [fb] [card] 7370 Klein Rd, Hillman, MI 49746

  // [fb] intro: "Certified Chimney Sweep through Safety Institute of America. I sweep chimneys
  // and do inspections. I also assist home owners with hearth appliance installs."
  // The certifying body's full name is the Chimney Safety Institute of America (CSIA); his
  // profile picture is their Certified Chimney Sweep badge [fb].
  certified: "Certified chimney sweep through the Chimney Safety Institute of America.",
  installs: "I also assist home owners with hearth appliance installs.",

  phone: "(989) 619-0041", // [fb]
  phoneHref: "tel:+19896190041",
  email: "semperfichimneyservice@gmail.com", // [fb] "Semperfichimneyservice@gmail.com"

  facebook: "https://www.facebook.com/p/Semper-Fi-Chimney-Service-LLC-100083714079524", // [fb]
} as const;

// [fb] "I sweep chimneys and do inspections. I also assist home owners with hearth appliance installs."
export const services = [
  // `says` the services in his own words; the inspection rule is from lib/chimney.ts
  { key: "sweeping", name: "Chimney sweeping", says: "Certified chimney sweep through the Chimney Safety Institute of America.", more: "When to sweep" },
  { key: "inspections", name: "Inspections", says: "Every chimney should be inspected at least once a year.", more: "Inside a chimney" },
  { key: "installs", name: "Hearth appliance installs", says: "I also assist home owners with hearth appliance installs.", more: "Putting in a wood stove" },
] as const;

// [google] His best and most recent Google reviews, all 5 stars, posted about three
// months before 2026-12-05. Their words exactly; a long one is cut with "…" and
// nothing added. Names are first name and last initial. Four is enough (Chris, 2026-12-05).
export const google = {
  url: "https://maps.google.com/?cid=5799853133178785227",
  count: 33, // [google] as of 2026-12-05
} as const;

export const reviews = [
  {
    name: "Dustin M.",
    text: "Patrick and Randy did an awesome job on my install. Could not be happier. They showed up when they said they would, had everything they needed and got it done quickly. I would recommend them for a cleaning, Inspection and installs. Hard to find good trades in this area. Id give it 6 out of 5 stars if I could.",
  },
  {
    name: "Karen F.",
    text: "Patrick was AMAZING! From selecting the wood stove for our home all the way through to the installation. So fast and professional!! I strongly recommend him. So happy with ours and can’t wait to use for those cold winter days.",
  },
  {
    name: "Mark C.",
    text: "I called Patrick from Semper Fi Chimney Services, and he and Randy came out to clean my chimney. … They took their time and made sure everything was safe and correct. They cleaned everything up, and left my house and property better than they found it, I was VERY HAPPY, VERY HAPPY when they were finished.",
  },
  {
    name: "Ruth M.",
    text: "Patrick and Randy did an awesome job! Showed up on time, didn't leave a mess and were very friendly and knew what they were doing. Would highly recommend them! Five stars",
  },
] as const;

/** The menu. Contact isn't in it: it has the header's button. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
] as const;

export const mainAction = { href: "/contact", label: "Contact" } as const;
