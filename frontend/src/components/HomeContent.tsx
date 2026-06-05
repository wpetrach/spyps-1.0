import { useTranslations } from "next-intl";
import InspectionForm from "./InspectionForm";

const steps = ["step1", "step2", "step3", "step4"] as const;

export default function HomeContent() {
  const t = useTranslations("home");

  return (
    <main className="home-page">
      <section className="hero">
        <p className="hero__badge">{t("availability")}</p>
        <h1 className="hero__title">{t("hero.title")}</h1>
        <p className="hero__subtitle">{t("hero.subtitle")}</p>
        <InspectionForm />
      </section>

      <section className="how-it-works">
        <h2 className="section-title">{t("howItWorks.title")}</h2>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article key={step} className="step-card">
              <span className="step-card__number">{index + 1}</span>
              <h3 className="step-card__title">{t(`howItWorks.${step}.title`)}</h3>
              <p className="step-card__body">{t(`howItWorks.${step}.body`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="agents-cta">
        <h2 className="agents-cta__title">{t("agents.title")}</h2>
        <p className="agents-cta__body">{t("agents.body")}</p>
        <button type="button" className="btn btn--secondary">
          {t("agents.cta")}
        </button>
      </section>
    </main>
  );
}
