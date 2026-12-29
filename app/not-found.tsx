import type { Metadata } from "next";
import { Button, TextLink } from "@/components/Button";
import Message from "@/components/Message";
import { sf } from "@/lib/semper-fi";

export const metadata: Metadata = {
  title: "Page not found",
  description: `That page isn't on the ${sf.shortName} site.`,
};

export default function NotFound() {
  return (
    <Message title="That page isn’t here." button={<Button href="/">Back home</Button>}>
      It may have moved. Head back home, or call {sf.ownerFirst} at{" "}
      <TextLink look="strong" href={sf.phoneHref}>
        {sf.phone}
      </TextLink>
      .
    </Message>
  );
}
