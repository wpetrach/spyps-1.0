import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function SiteHeader() {
  const t = useTranslations("header");

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-logo">
          <span className="site-logo__mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </span>
          {t("logo")}
        </Link>

        <nav className="site-header__nav">
          <LanguageSwitcher />
          <Link href="/login" className="btn btn--ghost">
            {t("login")}
          </Link>
          <Link href="/" className="btn btn--primary">
            {t("startInspection")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
