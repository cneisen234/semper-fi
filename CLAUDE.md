@AGENTS.md

# Semper Fi Chimney Service — site decisions

Decisions for this site, recorded as Chris makes them.

## Business (confirmed)
- Semper Fi Chimney Service, LLC — chimney sweep and maintenance, Hillman, MI.
- Owner: Patrick Harder, GySgt USMC Retired (business card, sent by Chris 2026-12-05).
- His own words (Facebook intro): "Certified Chimney Sweep through Safety Institute of America. I sweep chimneys and do inspections. I also assist home owners with hearth appliance installs."

## Patrick (from Chris)
- A nice, approachable guy. The site must feel that way, never tough-guy or stiff (Chris, 2026-12-05).

## Brand
- **No established branding.** Chris is defining the whole brand from scratch (Chris, 2026-12-05). The business card (flag + USMC emblem) and truck door lettering are not a brand to keep.
- **Don't use the official USMC emblem (eagle, globe and anchor) or other Marine Corps marks.** They're protected Marine Corps trademarks and need a license for business use. His service can shape the identity in other ways (noted to Chris 2026-12-05).

## The anchor (no logo: the concept is the source, Chris 2026-12-05)
Every brand choice (colors, fonts, pieces) is checked against this, the way other sites check against a logo:
- **What:** an old American trade made new. Chimney sweeping done properly, to today's standards.
- **Feeling:** the classic sweep's cheerful pride in honest, dirty work; the world up among the rooftops; a little luck and charm. Leaned into only slightly.
- **Where:** rural Northern Michigan: real homes, wood heat, the local tradesman. American, never European.
- **Who:** a friendly, approachable retired Gunny. His service shows as why the work is done right, with dignity and restraint, never costume or self-promotion. No Marine Corps marks.
- **Win condition:** people feel it without connecting it to Mary Poppins, Victorian London or military costume.
- **Test:** does it come from this anchor, and would it only make sense for Semper Fi? If not, cut it.

## Brand picks (Chris, 2026-12-05)
- **Colors: Dress Blue & Scarlet.** Chris likes that it leans a bit into red, white and blue.
  - paper `#F4F2EE` (dress white), bone `#E6E3DC` (khaki), line `#D3CFC6`, stone `#62656E` (gunmetal), ink `#1A1D26` (midnight)
  - lead `#1E2A44` (dress blue: the one deep field, main buttons)
  - pop `#B3202C` (scarlet stripe: used thin), pop on navy `#E2626B` (stripes only: 4.2:1 on navy is too low for small text)
  - Scarlet stays small: labels on light ground, the quote marks, one wisp under the headline, the mark on the open stove door, and sweep season and the needle on the dial. Chris rejected a short red tick on a divider as "slapped on": red has to do a real job.
- **Fonts: Cast Iron.** Archivo expanded (`wdth` 125, 800) for headlines; Archivo condensed (`wdth` 80, 600) for labels, nav, buttons. Body: Nunito Sans.
- Chris: the overall look is still generic. A logo and the site's unique element are still to come.
- **Unique element: the Brush Star + the Woodsmoke Line, together** (Chris, 2026-12-05).
  - Brush Star: a chimney brush seen end-on, its wire bristles making a star. Chris loves that it ties to red, white and blue through his tool, not a flag.
  - Woodsmoke Line: one drawn line of chimney smoke, rising and curling. Chris: it "completes" the idea.
  - Unique element first, then the logo.
  - **The red, white and blue must be SUBTLE** (Chris, 2026-12-05). People should think "heh, I see what he did there, that's clever," never "is this guy a chimney sweep or a patriot?" Chimney sweep reads first; stars and stripes is the second-look discovery.
    - No brush sticking out of a chimney: it read as odd, and the redraw read as odder (Chris, 2026-12-05). Inside a cut-open flue is fine.
    - Star and smoke are usually neutral or tone-on-tone. Scarlet smoke appears once per page; a white star on navy is rare.
    - All three colors meet in one small spot only (e.g. the seal), never large together.
    - One large star per page, ever. Never rows of stars. Copy never mentions the flag.

## Logo (Chris, 2026-12-05)
- **Picked: the patch.** The round seal grown into a shirt patch: a stitched edge, a thin scarlet ring, "SEMPER FI" arched over the top and "CHIMNEY SERVICE" under the bottom, and the Brush Star in the middle with the brush's threaded fitting (a small hex with a hole) at its center.
- **Its military feel is wanted.** Lean subtly into his service without being obvious; Chris says the patch does this very well (2026-12-05). Don't suggest softening it toward a "trade patch".
- Refinements (Chris approved working on these, 2026-12-05):
  - The big patch's center is drawn as separate steel wire strands with uneven tips, around a larger threaded fitting, so it reads as a brush, not fur.
  - Small version (navbar): no stitches or words, a solid edge, a thick scarlet ring, and dense wire with straight star edges.
  - Favicon: 48 and 32 keep the scarlet ring; 16 is only the star on the navy circle. A loose, thick wire star at small sizes reads as a snowflake or a flower, so small stars use dense wire and straight edges.
  - The patch replaces the old "Veteran owned · Hillman, Michigan" seal on the booking card. One mark, not two.
- Rejected:
  - The chimney "i": cheesy.
  - The chimney stack (name inside a brick chimney): no.
  - The smoke S: "looks more like smoke from a coffee mug than a chimney."
  - The Brush Star beside the name: shown, not picked.

## The big pieces (Chris, 2027-01-01)
He picked these after seeing them as rough ideas, with Bear Builders, Soady Poppers and Refind as the bar. Each is a real material from Patrick's photos, showing what Patrick does.
- **The cabin through the year** (`SeasonHero`), top of Home. It follows the season by itself on Michigan's date, and visitors never pick it. The season decides what's lit: the stove in winter, the attic in spring, the flue with the brush in it in fall. The lines are the old season card's, in `lib/seasons.ts`.
- **Headline:** "An old trade, done right." It replaced "I sweep chimneys and do inspections.", which was too obvious.
- **The cabin at night** (`NightCabin`), top of Services. Its buttons are stove doors (`StoveDoor`): each opens onto its service's part of the house and lights it there. Home's "What I do" has the same doors as links.
- **Explainers, like D & D's** ("We can do a lot of this type of stuff for Patrick"): one true fact, drawn. On Services: when to sweep (`SootDepth`), the parts of a chimney (`ChimneyParts`), putting in a wood stove and putting in an insert (`PutTogether`), and the wall cut open between his inside and outside photos (`ThroughWall`).
- **Everything about the trade is verified, the drawings as much as the words** (Chris: "make sure we verify it so we're not giving wrong info in his name"). Every line has its source in `lib/chimney.ts`: the chimney safety institute, a chimney guild, and the makers' install manuals. In the drawings: nothing that burns within 3 feet of a stove, chimneys at least 3 feet above the roof and 2 feet above anything within 10 feet, air space round every pipe, no wood or insulation against a chimney. Check a new drawing against the manuals before it goes on the site.
- **No lists of text buttons** (Chris). The button is the thing itself (`ThingButton`): stoves that light, parts that go into the room, his tools for the gallery's jobs, pins on the chimney.
- **Fieldstone is for dividers and backgrounds** (`StoneWall`), never a piece of its own. It has to look clean and finished: a level concrete cap with whole stones under it. A ragged top of loose stones "looks broken". It replaced the curved ground and the flat brick chimney with its smoke.
- **Sections on Services are divided** (Chris: everything "blends together"): each has its own ground, khaki or paper by turns, under a concrete ledge cut from the stone wall's cap (`.band`). "Inside a chimney" is dress blue with white text (Chris asked for it where it adds something): its light stone and orange flue stand out there. The sections with black stoves and pipe stay light, or those get lost.
- **The stove dial** (`StoveDial`), at the bottom of Home, its pipe standing on the stone wall: his year on a stove pipe thermometer, the needle at today, "When to call" beside it. It was on Contact; Chris moved it.
- **Rejected, don't bring back:** looking down the flue from the roof ("dumb").
- The pictures in `public/drawn/` are rendered. The models, the scripts that make them and the rough preview are in `~/.claude/projects/-Users-christopherneisen-Desktop-client-websites-semper-fi/design-ideas/`.

## Site decisions
- **No hours or open/closed sign.** He's not a storefront. Use a similar idea in its place (to be decided) (Chris, 2026-12-05).
  - It's the season: the cabin at the top of Home and the stove dial at the bottom. Across the year the lines cover all three of his services; summer is the hearth install, so it never reads as a slow season (Chris, 2027-01-01).
- **The navbar's main button says "Contact"** (was "Call Patrick"; Chris, 2026-12-05). Contact isn't repeated as a nav link; the footer lists it.
- Pages: Home, Services, Reviews, About, plus Contact. Built one at a time, Chris reviews each.
- **No Our Work page** (Chris, 2026-12-05): Services carries his photos, so it would repeat them. Home's buttons go to Services. **"From the job" and "See the work" are banned wording:** they read as AI to Chris (2027-01-01). It's "Stoves and chimneys", "More photos" and "Services".

## Page decisions (Chris, 2026-12-05)
- **Show, don't tell.** His photos carry the pages. Don't add words to fill out thin copy, and don't quote his posts on the page.
- **Services:** the night cabin, the explainers, then one gallery, "Chimney work". ("Tall pipe" was removed and "Stone chimney" renamed "Stone chimney liner", Patrick, 2026-12-12.)
  - **Photos are labeled by job** (Chris, 2026-12-17; the earlier "no photo claims which job" was a mistake). One gallery, "Chimney work", grouped by job: each job's button is its thing (a brush, a pipe through a wall, a pellet stove, an insert) and jumps to that job's first photo; the small photos and dots are only that job's; the arrows run through every photo across all jobs; under the photo stand its name, the job and its place in it. On phones the small photos sit under the large one. (First built as job names over grouped chips with a tag on the photo; Chris: the UX could be better, 2026-12-17.)
  - Jobs so far: "Sweeping and inspections" (the four chimney photos) and "Through-the-wall chimneys" (Patrick's "through the wall": the stove pipe goes out through the house wall and a chimney runs up the outside; four photos he sent 2026-12-17, `through-wall-*.webp`; the gable photo is cropped to drop his trailer's Marine Corps emblem and plate).
  - "Stoves and inserts": the two photos that stood in the old hearth section.
  - "Pellet stove installs" (Patrick's "pellets stove installs", 2026-12-17): ten photos, `pellet-*.webp`. "Vent under a window" uses the existing `pellet-vent-siding.webp` (the same photo he sent). Home's "Pellet stove" photo (`pellet-stove-lit.webp`) is another shot of the knotty pine stove.
- **Reviews is its own page, in Our Work's old place in the menu** (Chris, 2026-12-05). Never put the reviews on Home: Home keeps its "From the job" photos. Four of his Google reviews (Dustin M., Karen F., Mark C., Ruth M.), their words exactly, first name and last initial; four is enough (Chris). Dustin's is shown large, on a card against the stone wall. "33 reviews on Google" (as of 2026-12-05) links to his Google listing; no star rating number (Chris removed "4.6 on Google").
- **About** (Chris, 2026-12-05): his name and rank, his own Facebook words, "Based in Hillman, Michigan". **His photo replaced the large patch** (Patrick asked, 2026-12-12): `patrick-harder.webp`, cut out of the dark background onto a slate-blue backdrop (a light one blended into the page), in the site's photo frame. No story yet; add it if Patrick sends one.
  - **His truck door lettering sits at the bottom of About** (Patrick asked, 2026-12-12), redrawn to match the truck exactly (`components/TruckMark.tsx`, generated from the fonts' real outlines: Times New Roman, Impact, Arial Black slanted; sizes and colors measured off the truck photo). The truck's Marine Corps emblem is replaced by the CSIA certified-sweep logo (Patrick's ask; Chris supplied the file). The sweep figure is the same top-hat silhouette as the truck's (found online, Chris confirmed the match). Aligned to the name's rule: the CSIA logo starts at its left end, the sweep ends at its right, the two lines are centered between them, and the sweep is as tall as the two lines. On About it closes his bio in the text column (desktop and phone). Reviewers also name a "Randy"; leave him off until Patrick confirms his role.
- **Contact:** "Contact", one line pointing to Facebook, and the card with his phone and email (the patch on its corner). No form. No address or map: keep it as is (Chris, 2026-12-05); he isn't a storefront.
- **One gallery per page**, ported from Refind's (`components/WorkGallery.tsx` + `Zoom.tsx`) and branded with the brush star: a star medallion crowns the frame, and the small photo showing carries the star (like the navbar's current page). Dots stay plain: never a row of stars.
- **Star headings standard:** a brush star marking a heading sits in line, in front of it, centered on the first line of capitals (`StarTitle` in `components/Title.tsx`, `.star-head`). Use it everywhere a star marks a heading.

## Launch (Chris, 2026-12-05)
- **Not a demo: it goes live as soon as it's built.** His real phone (989) 619-0041 and email semperfichimneyservice@gmail.com are on the site (from his Facebook page).
- **No contact form unless Patrick asks for one.** The Contact page is a contact info page. Home has no contact section: the Contact button covers it (Chris: "redundant"). `components/ContactCard.tsx` (his phone and email, the patch on its corner) is kept for the Contact page.
- **reCAPTCHA v3 on every page, the same setup as the other sites:** script in the root layout, Google's badge hidden, its required notice in the footer, `lib/recaptcha.ts` for the server check. Phone and email show normally. `lib/recaptcha.ts` stays though no form uses it yet. A "tap to show" reveal was tried and rejected.
- Footer credit: "Website by Kindling Digital", linking to https://www.kindlingdigital.org/.
- **His domain: semperfichimney.com** (Chris, 2026-12-05), live. `siteUrl` in `lib/semper-fi.ts` has the `www`, because the address without it forwards there (2026-12-29).
- Photos: 9 of his Facebook photos (the two no page used were removed, Chris, 2026-12-29), his portrait, four through-the-wall and nine pellet stove job photos kept in `public/photos/` (webp). `stone-chimney-lake` was the first hero, and is in the gallery.

## Direction: An Old Trade, Done Right (chosen by Chris, 2026-12-05)
- Modernize an old trade: making an old thing new.
- Lean **slightly** into the classic-sweep charm for its *feeling*, never its *source*. If anyone thinks "I can almost see Mary Poppins coming down on an umbrella," we lose. Create the feeling without people connecting it to the source.
- **No old-timey European feel** (Chris, 2026-12-05: "We're not in Europe so this would look ridiculous"). No London rooftops, clustered chimney pots, cobblestones, gas lamps, crests, guild emblems or Old World lettering. The "old trade" must feel at home in rural Northern Michigan.
- Rejected:
  - Before the First Fire: a look that changes by season means no single brand (he has none yet), and seasons are stock-image territory.
  - Gunny's Standard and What You Can't See: no.
  - See for Yourself: sounds generic.
  - Building the site around "Always Faithful", "Your Neighbor" or "Still Serving": cheesy and self-promoting.
  - "Safe at Home": too close to slop.
  - "Up on the Roof": doesn't match his personality.
