import { Globe } from "lucide-react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import type { SocialLink } from "@/lib/types";

function includesAny(target: string, values: string[]): boolean {
  return values.some((value) => target.includes(value));
}

export function getSocialIcon(link: SocialLink) {
  const text = `${link.label} ${link.url}`.toLowerCase();

  if (includesAny(text, ["github"])) {
    return <FaGithub className="size-4" aria-hidden />;
  }
  if (includesAny(text, ["linkedin"])) {
    return <FaLinkedin className="size-4" aria-hidden />;
  }
  if (includesAny(text, ["twitter", "x.com"])) {
    return <FaTwitter className="size-4" aria-hidden />;
  }
  if (includesAny(text, ["instagram"])) {
    return <FaInstagram className="size-4" aria-hidden />;
  }
  if (includesAny(text, ["facebook"])) {
    return <FaFacebook className="size-4" aria-hidden />;
  }
  if (includesAny(text, ["youtube"])) {
    return <FaYoutube className="size-4" aria-hidden />;
  }
  return <Globe className="size-4" aria-hidden />;
}
