import { siteProfile } from "../content/siteContent";
import { Locale } from "../types";
import { LanguageSwitch } from "./LanguageSwitch";
import { homeAnchorPath } from "../utils/paths";

const navItems = [
  { id: "about", href: homeAnchorPath("about") },
  { id: "skills", href: homeAnchorPath("skills") },
  { id: "projects", href: homeAnchorPath("projects") },
  { id: "experience", href: homeAnchorPath("experience") },
  { id: "contact", href: homeAnchorPath("contact") }
] as const;

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-topline">
        <a className="brand" href={homeAnchorPath("hero")}>
          <span className="brand-mark">X</span>
          <span>
            <strong>{siteProfile.name}</strong>
            <small>{siteProfile.location[locale]}</small>
          </span>
        </a>
        <div className="header-actions">
          <a className="header-link" href={siteProfile.resumePath} target="_blank" rel="noreferrer">
            {locale === "zh" ? "查看简历" : "Resume"}
          </a>
          <LanguageSwitch />
        </div>
      </div>
      <div className="header-navrow">
        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={item.href}>
              {siteProfile.sectionTitles[item.id][locale]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
