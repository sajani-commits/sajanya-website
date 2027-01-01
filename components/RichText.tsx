import Link from "next/link";
import { Fragment } from "react";

/** Turns [label](/path) into internal links. Everything else stays plain text. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    return (
      <Link key={index} href={link[2]!}>
        {link[1]}
      </Link>
    );
  });
}
