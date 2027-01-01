import Link from "next/link";
import { mainNav, footerLegal } from "@/data/navigation";
import { site, whatsappUrl } from "@/data/site";

const YEAR = 2027;

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold tracking-wide">MP HOMES</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">LTD</span>
          </div>
          <p className="mt-4 text-sm text-white/70">{site.tagline}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Explore</h3>
          <ul className="mt-4 space-y-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/80 transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={`tel:${site.primaryPhoneDisplay}`} className="hover:text-gold">
                {site.primaryPhoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl("Hello MP Homes, I would like to speak with an adviser.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp: {site.whatsappDisplay}
              </a>
            </li>
            <li>{site.website}</li>
            <li className="text-white/70">{site.officeAddress}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Legal</h3>
          <ul className="mt-4 space-y-2">
            {footerLegal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/80 transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                    <p>© {YEAR} MP Homes LTD. All rights reserved.</p>
                    <p>
            Site developed by{" "}
            <a
              href="https://www.stinetdigital.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold hover:underline"
            >
              Stinet Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}