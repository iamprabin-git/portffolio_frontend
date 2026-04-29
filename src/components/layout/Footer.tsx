import Image from "next/image";
import Link from "next/link";
import { getSocialIcon } from "@/lib/social-icon";
import { isValidImageSrc } from "@/lib/is-valid-image-url";
import { isExternalHttpHref } from "@/lib/is-valid-url";
import type { Profile, SocialLink } from "@/lib/types";

type FooterProps = {
  profile: Profile;
  socialLinks: SocialLink[];
};

export default function Footer({ profile, socialLinks }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold uppercase tracking-wider text-primary">Portfolio</p>
            <div className="mt-2 flex items-center gap-2">
              {isValidImageSrc(profile.logoUrl) ? (
                <Image
                  src={profile.logoUrl!.trim()}
                  alt={profile.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-md object-cover"
                />
              ) : isValidImageSrc(profile.iconUrl) ? (
                <Image
                  src={profile.iconUrl!.trim()}
                  alt={profile.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-md object-cover"
                />
              ) : null}
              <p className="break-words text-2xl font-bold text-foreground">{profile.name}</p>
            </div>
            <p className="mt-1 text-base text-muted-foreground">{profile.title}</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">Contact</p>
            <ul className="mt-3 space-y-2 text-base text-muted-foreground">
              {profile.email ? (
                <li>
                  <a href={`mailto:${profile.email}`} className="break-words hover:text-primary">
                    {profile.email}
                  </a>
                </li>
              ) : null}
              {profile.phone ? <li>{profile.phone}</li> : null}
              {profile.location ? <li>{profile.location}</li> : null}
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">Links</p>
            <ul className="mt-3 flex flex-col gap-2 text-base">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
            {socialLinks.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {socialLinks.filter((link) => isExternalHttpHref(link.url)).map((link, index) => (
                  <a
                    key={`${link.label}-${link.url}-${index}`}
                    href={link.url.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-secondary/80"
                  >
                    {getSocialIcon(link)}
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-center text-base text-muted-foreground sm:flex-row sm:text-left">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
