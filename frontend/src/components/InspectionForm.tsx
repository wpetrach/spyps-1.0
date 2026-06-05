"use client";

import { useTranslations } from "next-intl";

const categoryKeys = [
  "vehicles",
  "property",
  "products",
  "machinery",
  "sellerCheck",
  "documents",
  "onSiteCheck",
  "more",
] as const;

export default function InspectionForm() {
  const t = useTranslations("home");

  return (
    <section className="inspection-form" aria-labelledby="inspection-label">
      <label id="inspection-label" className="inspection-form__label">
        {t("inspection.label")}
      </label>

      <textarea
        className="inspection-form__input"
        placeholder={t("inspection.placeholder")}
        rows={3}
      />

      <div className="inspection-form__actions">
        <button type="button" className="chip">
          {t("inspection.pasteLink")}
        </button>
        <button type="button" className="chip">
          {t("inspection.addLocation")}
        </button>
        <button type="button" className="chip">
          {t("inspection.photosLater")}
        </button>
      </div>

      <button type="button" className="btn btn--primary btn--block">
        {t("inspection.submit")}
      </button>

      <ul className="feature-list">
        <li>{t("features.onSite")}</li>
        <li>{t("features.photosVideo")}</li>
        <li>{t("features.clearReport")}</li>
        <li>{t("features.contactProtected")}</li>
        <li>{t("features.international")}</li>
      </ul>

      <div className="category-row">
        {categoryKeys.map((key) => (
          <button key={key} type="button" className="category-pill">
            {t(`categories.${key}`)}
          </button>
        ))}
      </div>
    </section>
  );
}
