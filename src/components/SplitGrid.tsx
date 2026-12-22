import Image from "next/image";
import { ReactNode } from "react";

type SplitLink = {
  href: string;
  label: string;
  external?: boolean;
};

type SplitGridProps = {
  leftTitle: string;
  rightTitle: string;
  imageSrc: string;
  imageAlt: string;
  subtitle: string;
  children: ReactNode;
  links: SplitLink[];
  /** Set on the first grid of a page: its photo is the mobile LCP. */
  priority?: boolean;
};

export function SplitGrid({
  leftTitle,
  rightTitle,
  imageSrc,
  imageAlt,
  subtitle,
  children,
  links,
  priority = false,
}: SplitGridProps) {
  return (
    <section className="flex flex-col border-b border-black md:grid md:min-h-[calc(100vh-8rem)] md:grid-cols-[1fr_3fr_2fr] md:grid-rows-[auto_auto_1fr_auto] md:border-r">
      <div className="hidden items-center border-b border-r border-black pl-3 md:flex">
        <h2 className="text-[1.35rem] uppercase leading-[1.25] md:text-2xl">
          {leftTitle}
        </h2>
      </div>
      <div className="flex min-h-10 items-center border-b border-black pl-3 md:border-r">
        <h2 className="text-[1.35rem] uppercase leading-[1.25] md:text-2xl">
          {rightTitle}
        </h2>
      </div>
      <div className="relative order-first min-h-[50vh] overflow-hidden md:order-none md:row-span-4 md:min-h-full">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 34vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="hidden border-b border-r border-black md:block" />
      <div className="border-b border-black md:border-r">
        <h3 className="lined px-3 text-[1.875rem] uppercase leading-[1.25] sm:text-4xl md:text-[2.3125rem] xl:text-5xl">
          {subtitle}
        </h3>
      </div>
      <div className="hidden border-r border-black md:row-span-2 md:block" />
      <div className="columns-1 gap-8 p-5 md:columns-2 md:border-r md:p-8">
        {children}
      </div>
      <div className="grid grid-cols-2 border-t border-black sm:flex sm:divide-x sm:divide-black md:border-r">
        {links.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className={`flex min-h-12 items-center justify-center border-black px-2 py-3 text-center uppercase after:ml-1.5 after:text-xl after:content-['↗'] hover:bg-black hover:text-white sm:flex-1 sm:border-b-0 sm:border-r-0 sm:after:ml-2 sm:after:text-3xl ${index % 2 === 0 ? "border-r" : ""} ${index < links.length - (links.length % 2 === 0 ? 2 : 1) ? "border-b" : ""}`}
          >
            <span className="text-base leading-tight sm:text-xl md:text-2xl">
              {link.label}
            </span>
            {link.external ? (
              <span className="sr-only"> (opens in a new tab)</span>
            ) : null}
          </a>
        ))}
      </div>
    </section>
  );
}
