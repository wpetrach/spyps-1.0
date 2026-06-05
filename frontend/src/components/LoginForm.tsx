"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function LoginForm() {
  const t = useTranslations("login");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1 className="auth-card__title">{t("title")}</h1>
        <p className="auth-card__subtitle">{t("subtitle")}</p>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <label className="auth-form__field">
            <span>{t("username")}</span>
            <input type="text" name="username" autoComplete="username" />
          </label>

          <label className="auth-form__field">
            <span>{t("password")}</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
            />
          </label>

          <button type="submit" className="btn btn--primary btn--block">
            {t("submit")}
          </button>
        </form>

        <p className="auth-card__hint">
          {t("noAccount")}{" "}
          <Link href="/" className="auth-card__link">
            {t("startInspection")}
          </Link>
        </p>
      </div>
    </main>
  );
}
