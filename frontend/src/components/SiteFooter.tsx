import { useTranslations } from "next-intl";

export default function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span className="site-footer__brand">SPYPS</span>
        <span className="site-footer__tagline">{t("tagline")}</span>
        <span className="site-footer__rights">
          © {new Date().getFullYear()} SPYPS. {t("rights")}
        </span>
      </div>
    </footer>
  );
}
