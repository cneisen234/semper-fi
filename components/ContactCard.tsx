import { Patch } from "@/components/Marks";
import { sf } from "@/lib/semper-fi";

// The card with the patch sewn on its corner: his phone and email.
export default function ContactCard() {
  return (
    <div className="relative rounded-[10px] bg-bone px-[26px] pb-[30px] pt-[58px] min-[900px]:p-[34px]">
      <Patch size="lg" title="Semper Fi Chimney Service" className="visit-patch" />
      <dl>
        <dt className="label">Phone</dt>
        <dd className="mt-2">
          <a href={sf.phoneHref} className="cast text-[clamp(28px,3.2vw,38px)] text-lead no-underline hover:underline">
            {sf.phone}
          </a>
        </dd>
        <dt className="label mt-7">Email</dt>
        <dd className="mt-2">
          <a href={`mailto:${sf.email}`} className="text-[18px] font-bold text-ink underline-offset-4 hover:underline">
            {sf.emailParts[0]}
            <wbr />
            {sf.emailParts[1]}
          </a>
        </dd>
      </dl>
    </div>
  );
}
