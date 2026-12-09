import { useEffect, useId, useRef, useState } from "react";
import "./MultiProfessionalShowcase.css";
import ActionButton from "../../components/common/ActionButton/ActionButton";

function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 5v14m-7-7h14" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
    </svg>
  );
}

// Devuelve la descripción breve (siempre visible) y la extendida (solo con la tarjeta abierta).
// Si el profesional trae shortText y longText se usan tal cual; si no, la breve es la primera
// oración de text y la extendida es el texto completo. Con una sola oración no hay extendida.
function getDescriptions(professional) {
  if (professional.shortText) {
    return { shortText: professional.shortText, longText: professional.longText || "" };
  }

  const text = professional.text || "";
  const firstSentence = text.match(/^(.+?[.!?])\s+\S/s);
  if (firstSentence) {
    return { shortText: firstSentence[1], longText: text };
  }

  return { shortText: text, longText: "" };
}

export default function MultiProfessionalShowcase({
  title = "Conoce a nuestro equipo",
  professionals = [],
  background = "white", // white | soft
}) {
  const hasBadges = professionals.some((professional) => professional.badge);

  // Una sola tarjeta puede estar abierta: se guarda su id, no un estado por tarjeta.
  const [openCardId, setOpenCardId] = useState(null);
  const openCardRef = useRef(null);
  const baseId = useId();

  // Cierra la tarjeta abierta al hacer clic fuera de ella o al presionar Escape.
  // Los listeners existen solo mientras haya una tarjeta abierta.
  useEffect(() => {
    if (openCardId === null) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      const openCard = openCardRef.current;
      if (openCard && !openCard.contains(event.target)) {
        setOpenCardId(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenCardId(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openCardId]);

  const toggleCard = (cardId) => {
    setOpenCardId((currentId) => {
      if (currentId === cardId) {
        return null;
      }
      return cardId;
    });
  };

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
            const cardId = professional.id || professional.name;
            const panelId = `${baseId}-${cardId.replace(/\s+/g, "-")}`;
            const isOpen = openCardId === cardId;
            const { shortText, longText } = getDescriptions(professional);

            // Solo la tarjeta abierta guarda la referencia que usa la detección de clic exterior.
            let cardRef = null;
            if (isOpen) {
              cardRef = openCardRef;
            }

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

            // El espacio del botón se reserva siempre para que Agenda y WhatsApp queden alineados.
            let toggleButton = null;
            let panel = null;
            if (longText) {
              let toggleLabel = "Ver descripción";
              let toggleIcon = <PlusIcon />;
              let panelClass = "multiProfessionalShowcase__panel";
              if (isOpen) {
                toggleLabel = "Menos información";
                toggleIcon = <MinusIcon />;
                panelClass = `${panelClass} multiProfessionalShowcase__panel--open`;
              }

              toggleButton = (
                <button
                  type="button"
                  className="multiProfessionalShowcase__toggle"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCard(cardId)}
                >
                  {toggleIcon}
                  {toggleLabel}
                </button>
              );

              panel = (
                <div id={panelId} className={panelClass}>
                  <div className="multiProfessionalShowcase__panelInner">
                    <p className="multiProfessionalShowcase__extended">{longText}</p>
                  </div>
                </div>
              );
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
              <article
                className="multiProfessionalShowcase__card"
                key={cardId}
                ref={cardRef}
                data-card-id={cardId}
              >
                {badgeSlot}

                <div className="multiProfessionalShowcase__photo">
                  <img src={professional.image} alt={professional.name} />
                </div>

                <div className="multiProfessionalShowcase__text">
                  <h3>{professional.name}</h3>
                  {badgeBlock}
                  <p className="multiProfessionalShowcase__shortText">{shortText}</p>
                </div>

                <div className="multiProfessionalShowcase__toggleSlot">{toggleButton}</div>

                {panel}

                {buttons}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
