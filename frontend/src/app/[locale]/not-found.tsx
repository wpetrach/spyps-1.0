import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFoundPage() {
  const t = useTranslations("errors");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1 className="auth-card__title">{t("notFound")}</h1>
        <p className="auth-card__subtitle">{t("notFoundBody")}</p>
        <Link href="/" className="btn btn--primary">
          {t("backHome")}
        </Link>
      </div>
    </main>
  );
}
