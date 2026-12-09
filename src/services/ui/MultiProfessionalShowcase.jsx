import "./MultiProfessionalShowcase.css";
import ActionButton from "../../components/common/ActionButton/ActionButton";

export default function MultiProfessionalShowcase({
  title = "Conoce a nuestro equipo",
  professionals = [],
  background = "white", // white | soft
}) {
  const hasBadges = professionals.some((professional) => professional.badge);

  return (
    <section className={`multiProfessionalShowcase multiProfessionalShowcase--${background}`}>
      <div className="multiProfessionalShowcase__inner">
        <div className="multiProfessionalShowcase__heading">
          <span className="multiProfessionalShowcase__headingLine" />
          <h2 className="multiProfessionalShowcase__title">{title}</h2>
          <span className="multiProfessionalShowcase__headingLine" />
        </div>

        <div className="multiProfessionalShowcase__grid">
          {professionals.map((professional) => {
            // La leyenda bajo el nombre (ej. "Atención desde los 18 años") solo se dibuja si viene en los datos.
            let badgeBlock = null;
            if (professional.badgeText) {
              badgeBlock = (
                <h4 className="multiProfessionalShowcase__badgeText">{professional.badgeText}</h4>
              );
            }

            let badgeSlot = null;
            if (hasBadges) {
              let slotClass = "multiProfessionalShowcase__badgeSlot";
              let badgeLabel = null;
              if (professional.badge) {
                badgeLabel = (
                  <span
                    className={`multiProfessionalShowcase__badge multiProfessionalShowcase__badge--${
                      professional.badge.color || "centro"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="m12 2.5 2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.49l-5.87 3.08 1.12-6.53L2.5 9.41l6.56-.95z" />
                    </svg>
                    {professional.badge.text}
                  </span>
                );
              } else {
                slotClass = `${slotClass} multiProfessionalShowcase__badgeSlot--empty`;
              }
              badgeSlot = <div className={slotClass}>{badgeLabel}</div>;
            }

            let agendaButton = null;
            if (professional.agenda) {
              agendaButton = (
                <div className="multiProfessionalShowcase__button">
                  <ActionButton
                    label={professional.agendaLabel || "Agenda"}
                    href={professional.agendaLink}
                    variant="centro"
                    glAdsConversionID={professional.agendaGTag}
                  />
                </div>
              );
            }

            let wspButton = null;
            if (professional.wsp) {
              wspButton = (
                <div className="multiProfessionalShowcase__button">
                  <ActionButton
                    label={professional.wspLabel || "WhatsApp"}
                    href={professional.wspLink}
                    variant="whatsapp"
                    wspmsg={professional.wspMsg}
                    glAdsConversionID={professional.wspGTag}
                  />
                </div>
              );
            }

            let buttons = null;
            if (professional.agenda || professional.wsp) {
              buttons = (
                <div className="multiProfessionalShowcase__buttons">
                  {agendaButton}
                  {wspButton}
                </div>
              );
            }

            return (
              <article className="multiProfessionalShowcase__card" key={professional.name}>
                {badgeSlot}

                <div className="multiProfessionalShowcase__photo">
                  <img src={professional.image} alt={professional.name} />
                </div>

                <div className="multiProfessionalShowcase__text">
                  <h3>{professional.name}</h3>
                  {badgeBlock}
                  <p>{professional.text}</p>
                </div>

                {buttons}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
