import { sf } from "@/lib/semper-fi";
import { TextLink } from "./Button";
import EmailAddress from "./EmailAddress";
import { Patch } from "./Marks";

/** His phone and email, with the patch sewn on the corner. */
export default function ContactCard() {
  return (
    <div className="relative rounded-[10px] bg-bone px-[26px] pb-[30px] pt-[58px] min-[900px]:p-[34px]">
      <Patch size="lg" title={sf.shortName} className="visit-patch" />
      <dl>
        <dt className="label">Phone</dt>
        <dd className="mt-2 mb-7">
          <TextLink look="phone" href={sf.phoneHref}>
            {sf.phone}
          </TextLink>
        </dd>
        <dt className="label">Email</dt>
        <dd className="mt-2">
          <EmailAddress look="email" />
        </dd>
      </dl>
    </div>
  );
}
