// Semper Fi Chimney Service: every business fact the site shows, in one place.
// Each fact names its source. Values marked DEMO are still guesses, to confirm
// before launch.
//
// Sources:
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

  // His domain (Chris, 2026-12-05). The sitemap, robots and share links use it.
  siteUrl: "https://semperfichimney.com",

  town: "Hillman, Michigan", // [fb] [card] 7370 Klein Rd, Hillman, MI 49746

  // [fb] intro: "Certified Chimney Sweep through Safety Institute of America. I sweep chimneys
  // and do inspections. I also assist home owners with hearth appliance installs."
  // The certifying body's full name is the Chimney Safety Institute of America (CSIA); his
  // profile picture is their Certified Chimney Sweep badge [fb].
  certified: "Certified chimney sweep through the Chimney Safety Institute of America.",
  installs: "I also assist home owners with hearth appliance installs.",

  // The site goes live when it's built, so these are his real details (Chris, 2026-12-05).
  phone: "(989) 619-0041", // [fb]
  phoneHref: "tel:+19896190041",
  email: "semperfichimneyservice@gmail.com", // [fb] "Semperfichimneyservice@gmail.com"
  emailParts: ["semperfichimneyservice", "@gmail.com"], // the email split at the @, so narrow spaces wrap it there and not mid-word

  facebook: "https://www.facebook.com/p/Semper-Fi-Chimney-Service-LLC-100083714079524", // [fb]
} as const;

// [fb] "I sweep chimneys and do inspections. I also assist home owners with hearth appliance installs."
export const services = [
  { key: "sweeping", name: "Chimney sweeping" },
  { key: "inspections", name: "Inspections" },
  { key: "installs", name: "Hearth appliance installs" },
] as const;

// ---- Reviews -------------------------------------------------------------------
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
    // cut: the full review runs about three times this long
    text: "I called Patrick from Semper Fi Chimney Services, and he and Randy came out to clean my chimney. … They took their time and made sure everything was safe and correct. They cleaned everything up, and left my house and property better than they found it, I was VERY HAPPY, VERY HAPPY when they were finished.",
  },
  {
    name: "Ruth M.",
    text: "Patrick and Randy did an awesome job! Showed up on time, didn't leave a mess and were very friendly and knew what they were doing. Would highly recommend them! Five stars",
  },
] as const;

// ---- Navigation --------------------------------------------------------------
// Four plain links (Kindling navigation rule: up to 6 show as plain links). The
// "Contact" button is the main action and isn't part of the menu, so Contact
// isn't repeated as a link (Chris, 2026-12-05: "Call Patrick" became "Contact").
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" }, // in Our Work's old place (Chris, 2026-12-05)
  { href: "/about", label: "About" },
] as const;

export const mainAction = { href: "/contact", label: "Contact" } as const;
