import Link from "next/link";
import { Chimney, Patch, Smoke } from "@/components/Marks";
import { mainAction, navLinks, sf } from "@/lib/semper-fi";

// The year is read once and cached, so the prerendered footer doesn't read the clock on every request.
async function thisYear() {
  "use cache";
  return new Date().getFullYear();
}

// Footer: the chimney again, smoke rising out of it, on the navy ground. Then the
// patch, the same links as the header (one "Explore" column, fewer than six), and
// how to reach him.
export default async function Footer() {
  const year = await thisYear();
  return (
    <footer className="mt-auto">
      <div className="foot-edge" aria-hidden="true">
        <Smoke className="smoke" />
        <svg className="ground" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path d="M0 40 C 260 22, 520 52, 820 36 S 1260 20, 1440 34 L1440 70 L0 70 Z" fill="currentColor" />
        </svg>
        <Chimney className="chimney" />
      </div>

      <div className="on-navy bg-lead text-on-lead/80">
        <div className="wrap grid gap-10 pb-14 pt-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${sf.shortName}, home`} className="inline-flex items-center gap-3 no-underline">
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
                  <Link href={l.href} className="no-underline hover:text-on-lead hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label">Call or write</p>
            <p className="mt-3 leading-relaxed">
              <a href={sf.phoneHref} className="font-bold text-on-lead no-underline hover:underline">
                {sf.phone}
              </a>
              <br />
              <a href={`mailto:${sf.email}`} className="no-underline hover:text-on-lead hover:underline">
                {sf.emailParts[0]}
                <wbr />
                {sf.emailParts[1]}
              </a>
            </p>
          </div>

          <div>
            <p className="label">Based in</p>
            <p className="mt-3 leading-relaxed">{sf.town}</p>
            <a href={sf.facebook} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block no-underline hover:text-on-lead hover:underline">
              Facebook
            </a>
          </div>
        </div>
        <div className="border-t border-on-lead/15">
          <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 py-5 text-[13px] text-on-lead/60">
            <p>
              © {year} {sf.name}
            </p>
            <p>
              Website by{" "}
              <a href="https://www.kindlingdigital.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-on-lead/80 no-underline hover:text-on-lead hover:underline">
                Kindling Digital
              </a>
            </p>
          </div>
          {/* Google's required notice; it stands in for the floating reCAPTCHA badge */}
          {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ? (
            <p className="wrap pb-5 text-[12px] text-on-lead/60">
              Protected by reCAPTCHA. The Google{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-on-lead">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-on-lead">
                Terms of Service
              </a>{" "}
              apply.
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
