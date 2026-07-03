import { useLanguage } from "./LanguageProvider";

export function LanguageSwitch() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <button className="language-switch" onClick={toggleLocale} type="button">
      <span className={locale === "zh" ? "language-chip active" : "language-chip"}>中</span>
      <span className={locale === "en" ? "language-chip active" : "language-chip"}>EN</span>
    </button>
  );
}

