import Link from "next/link";
import { yearLabel } from "@/lib/dates";
import { RECAPTCHA_SITE_KEY } from "@/lib/recaptcha-client";
import { mainAction, navLinks, sf } from "@/lib/semper-fi";
import { TextLink } from "./Button";
import EmailAddress from "./EmailAddress";
import { Chimney, Patch, Smoke } from "./Marks";
import { RecaptchaNote } from "./RecaptchaNote";

/** Kept with the page: Next won't build a page ahead of time that reads the clock by itself. */
async function thisYear() {
  "use cache";
  return yearLabel(new Date());
}

export default async function Footer() {
  const year = await thisYear();
  return (
    <footer className="mt-auto">
      <div className="foot-edge" aria-hidden="true">
        <Smoke />
        <svg className="ground" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path d="M0 40 C 260 22, 520 52, 820 36 S 1260 20, 1440 34 L1440 70 L0 70 Z" fill="currentColor" />
        </svg>
        <Chimney />
      </div>

      <div className="on-navy bg-lead text-on-lead/80">
        <div className="wrap grid gap-10 pb-14 pt-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${sf.shortName}, home`} className="inline-flex items-center gap-3">
              <Patch size="sm" className="h-12 w-12 shrink-0" />
              <span className="cast text-[22px] text-on-lead">{sf.mark}</span>
            </Link>
            <p className="mt-4 max-w-[19rem] leading-relaxed">Chimney sweeping, inspections and hearth appliance installs. Veteran owned.</p>
          </div>

          <nav aria-label="Footer">
            <p className="label">Explore</p>
            <ul className="mt-3 space-y-1.5">
              {[...navLinks, mainAction].map((l) => (
                <li key={l.href}>
                  <TextLink look="footer" href={l.href}>
                    {l.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label">Call or write</p>
            <p className="mt-3 leading-relaxed">
              <TextLink look="footerPhone" href={sf.phoneHref}>
                {sf.phone}
              </TextLink>
              <br />
              <EmailAddress look="footer" />
            </p>
          </div>

          <div>
            <p className="label">Based in</p>
            <p className="mt-3 mb-2 leading-relaxed">{sf.town}</p>
            <TextLink look="footer" href={sf.facebook}>
              Facebook
            </TextLink>
          </div>
        </div>
        <div className="border-t border-on-lead/15">
          <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-5 text-[13px] text-on-lead/60">
            <p>
              © {year} {sf.name}
            </p>
            <p>
              Website by{" "}
              <TextLink look="credit" href="https://www.kindlingdigital.org/">
                Kindling Digital
              </TextLink>
            </p>
          </div>
          {RECAPTCHA_SITE_KEY && (
            <p className="wrap pb-5 text-[12px] text-on-lead/60">
              <RecaptchaNote />
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
