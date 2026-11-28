import { useId, useState } from "react";
import { Link } from "react-router-dom";

function ArrowIcon() {
  return (
    <svg
      className="navMenu__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// Enlace del menú con una lista desplegable. El texto navega a la sección del Inicio y la
// lista se abre con el botón de la flecha; con "openOnHover" también al pasar el mouse.
export default function NavMenu({ label, to, items, linkClassName, openOnHover, onNavigate }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const handleNavigate = () => {
    setOpen(false);
    if (onNavigate) {
      onNavigate();
    }
  };

  const handlePointerEnter = (event) => {
    if (openOnHover && event.pointerType === "mouse") {
      setOpen(true);
    }
  };

  const handlePointerLeave = (event) => {
    if (openOnHover && event.pointerType === "mouse") {
      setOpen(false);
    }
  };

  // Con el mouse la lista ya está abierta al llegar a la flecha, así que el clic no la cierra.
  const handleToggle = (event) => {
    if (openOnHover && event.nativeEvent.pointerType === "mouse") {
      setOpen(true);
      return;
    }
    setOpen((current) => !current);
  };

  const handleBlur = (event) => {
    if (openOnHover && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  let menuClassName = "navMenu";
  if (open) {
    menuClassName = "navMenu navMenu--open";
  }

  return (
    <div
      className={menuClassName}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div className="navMenu__head">
        <Link className={linkClassName} to={to} onClick={handleNavigate}>
          {label}
        </Link>
        <button
          type="button"
          className="navMenu__toggle"
          aria-label={`Mostrar lista de ${label}`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={handleToggle}
        >
          <ArrowIcon />
        </button>
      </div>

      <div className="navMenu__panel" id={panelId}>
        <ul className="navMenu__list">
          {items.map((item) => (
            <li key={item.route}>
              <Link className="navMenu__link" to={item.route} onClick={handleNavigate}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
