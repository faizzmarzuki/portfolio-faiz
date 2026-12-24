import { IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { ChaosButton } from "@/components/chaos-button";
import { Reveal } from "@/components/reveal";
import { Selection } from "@/components/selection";
import { Github, LinkedIn, Twitter } from "@/constant/const";

const socials = [
  { name: "LinkedIn", href: LinkedIn, Icon: IconBrandLinkedin },
  { name: "GitHub", href: Github, Icon: IconBrandGithub },
  { name: "X", href: Twitter, Icon: IconBrandX },
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1360px] px-4 pb-36 pt-40 sm:px-6">
      <Reveal className="group relative mx-2">
        <p className="footer-name">Faiz Marzuki</p>
        <Selection
          label="Frame 1999"
          className="selection--purple opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
      </Reveal>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
        <div className="flex gap-3">
          {socials.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="cta cta--round"
            >
              <Icon size={20} stroke={1.8} />
            </a>
          ))}
        </div>
        <p className="text-sm text-soft">
          © {new Date().getFullYear()} Faiz Marzuki. <ChaosButton />
        </p>
      </div>
    </footer>
  );
}
