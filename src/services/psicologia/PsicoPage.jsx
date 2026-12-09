import "./PsicoPage.css";
import { Helmet } from "react-helmet-async";
import BreadcrumbData from "../../components/common/BreadcrumbData/BreadcrumbData";
import ActionButton from "../../components/common/ActionButton/ActionButton";
import MultiProfessionalShowcase from "../ui/MultiProfessionalShowcase";
import TopicChipGrid from "../ui/TopicChipGrid";

export default function PsicoPage() {
  return (
    <>
      <Helmet>
        <title>Psicología en Antofagasta | KINECLIN Centro de Salud</title>
        <meta
          name="description"
          content="Atención psicológica en Antofagasta: ansiedad, estado de ánimo, autoestima y procesos personales. Acompañamiento profesional y agenda online en KINECLIN."
        />
        <link rel="canonical" href="https://www.kineclin.cl/psicologia" />
      </Helmet>
      <BreadcrumbData name="Psicología" path="/psicologia" />

      <main className="psicoPage">
        <section className="psicoHero">
          <div className="psicoHero__inner">
            <h1 className="psicoHero__title">PSICOLOGÍA</h1>

            <p className="psicoHero__lead">
              Un espacio seguro para comprender lo que sientes, fortalecer tu bienestar
              emocional y avanzar hacia una vida con mayor equilibrio y sentido.
            </p>
          </div>
        </section>
        <section className="psicoSection psicoSection--white">
          <div className="psicoSection__inner psicoSection__inner--center">
            <h2 className="psicoSection__title">Nuestro enfoque</h2>
            <p className="psicoText">
              En Kineclin entendemos la salud mental como un proceso{" "}
              <strong>integral y profundamente personal</strong>. Generamos un{" "}
              <strong>espacio seguro, cercano y libre de juicios</strong>, donde cada persona
              pueda explorar lo que siente y comprender su experiencia con acompañamiento
              profesional. Trabajamos desde una mirada que integra{" "}
              <strong>emociones, pensamiento y cuerpo</strong>, promoviendo un proceso{" "}
              <strong>personalizado</strong> que respeta los tiempos de cada persona e
              incorpora herramientas terapéuticas para avanzar hacia el bienestar,
              fortaleciendo la <strong>autocomprensión</strong>, la{" "}
              <strong>regulación emocional</strong> y la construcción de una{" "}
              <strong>vida con mayor sentido</strong>.
            </p>
          </div>
        </section>

        <TopicChipGrid
          title="¿En qué podemos ayudarte?"
          titleAlign="left"
          background="soft"
          items={[
            "Ansiedad y estrés",
            "Estado de ánimo bajo o depresión",
            "Autoestima y autoconocimiento",
            "Relaciones y vínculos",
            "Gestión emocional",
            "Procesos personales",
          ]}
        />
        <section className="psicoSection psicoSection--white">
          <section className="psicoSection psicoSection--alt">
            <MultiProfessionalShowcase
              title="Conoce a nuestras profesionales"
              professionals={[
                {
                  id: "rossie-davila",
                  image: "/psicologia/psicRossie.jpg",
                  name: "Psic. Rossie Dávila",
                  badgeText: "Atención desde los 12 años",
                  text: "Psicóloga clínica con enfoque cognitivo-conductual y terapias de tercera generación (ACT y DBT). Acompaña a adolescentes y adultos en ansiedad, ánimo, regulación emocional, neurodivergencias (TEA y TDAH), autoestima y duelo, además de terapia de pareja y evaluaciones psicométricas, en un espacio seguro, empático y basado en evidencia.",
                  wsp: true,
                  wspLink: "https://wa.me/56950833838",
                  wspMsg:
                    "Hola, quisiera agendar una cita con psicóloga Rossie Dávila. ¿Me podrían indicar disponibilidad?",
                  agenda: true,
                  agendaLink:
                    "https://99cc847c17b2db7b36831a8547ec3db203e2aff1.agenda.softwaremedilink.com/agenda/profesional?id_profesional=44",
                },
                {
                  id: "paulina-garcia",
                  image: "/psicologia/psicPaulina.jpg",
                  name: "Psic. Paulina García",
                  badgeText: "Atención desde los 14 años",
                  shortText: "Acompaña a adolescentes y adultos en procesos de autoconocimiento.",
                  longText:
                    "Acompaña a adolescentes y adultos en procesos de autoconocimiento y bienestar emocional, integrando Terapia de Aceptación y Compromiso (ACT) con Mindfulness Relacional para promover una relación más compasiva consigo mismo.",
                  wsp: true,
                  wspLink: "https://wa.me/56950833838",
                  wspMsg:
                    "Hola, quisiera agendar una cita con psicóloga Paulina Garcia. ¿Me podrían indicar disponibilidad?",
                  wspGTag: "AW-17683213103/K8QLCM-4vJocEK_WgfBB",
                  agenda: true,
                  agendaLink:
                    "https://99cc847c17b2db7b36831a8547ec3db203e2aff1.agenda.softwaremedilink.com/agenda/profesional?modalidad=1&id_profesional=10&id_motivo_especialidad=17",
                  agendaGTag: "AW-17683213103/yzWkCJ6bwJocEK_WgfBB",
                },
                {
                  id: "valentina-gonzalez",
                  image: "/psicologia/psicValentina.jpg",
                  name: "Psic. Valentina González",
                  badgeText: "Atención desde los 14 años",
                  shortText:
                    "Acompaña a adolescentes y adultos en procesos de autoconocimiento y transformación.",
                  longText:
                    "Acompaña a adolescentes y adultos en procesos de autoconocimiento y transformación desde un enfoque integrador, adaptado a las necesidades y objetivos de cada persona. Brinda un espacio de escucha flexible y respetuoso de cada proceso terapéutico.",
                  wsp: true,
                  wspLink: "https://wa.me/56950833838",
                  wspMsg:
                    "Hola, quisiera agendar una cita con psicóloga Valentina González. ¿Me podrían indicar disponibilidad?",
                  agenda: true,
                  agendaLink:
                    "https://99cc847c17b2db7b36831a8547ec3db203e2aff1.agenda.softwaremedilink.com/agenda/profesional?modalidad=1&id_profesional=40",
                },
                {
                  id: "fernanda-riveros",
                  image: "/psicologia/psicFernanda.jpg",
                  name: "Psic. Fernanda Riveros",
                  badgeText: "Atención desde los 18 años",
                  text: "Psicóloga clínica con enfoque sistémico y perspectiva de género. Acompaña procesos terapéuticos en adultos desde un espacio seguro y personalizado, promoviendo la conexión entre cuerpo, mente y emociones.",
                  wsp: true,
                  wspLink: "https://wa.me/56950833838",
                  wspMsg:
                    "Hola, quisiera agendar una cita con psicóloga Fernanda Riveros. ¿Me podrían indicar disponibilidad?",
                  wspGTag: "AW-17683213103/6y8eCPbSp5ocEK_WgfBB",
                  agenda: true,
                  agendaLink:
                    "https://99cc847c17b2db7b36831a8547ec3db203e2aff1.agenda.softwaremedilink.com/agenda/profesional?modalidad=1&id_profesional=36&id_motivo_especialidad=17",
                  agendaGTag: "AW-17683213103/XXxMCNDEu5ocEK_WgfBB",
                },
                {
                  id: "montserrat-rivera",
                  image: "/psicologia/psicMontserrat.jpg",
                  name: "Psic. Montserrat Rivera",
                  badgeText: "Atención desde los 18 años",
                  text: "Psicóloga clínica diplomada en Trastornos de la Personalidad. Acompaña procesos terapéuticos desde un enfoque cognitivo constructivista, abordando vivencias traumáticas, neurodivergencia y ansiedad en adultos.",
                  wsp: true,
                  wspLink: "https://wa.me/56950833838",
                  wspMsg:
                    "Hola, quisiera agendar una cita con psicóloga Montserrat Rivera. ¿Me podrían indicar disponibilidad?",
                  agenda: true,
                  agendaLink:
                    "https://99cc847c17b2db7b36831a8547ec3db203e2aff1.agenda.softwaremedilink.com/agenda/profesional?id_profesional=43",
                },
              ]}
            />
          </section>
        </section>
        <section className="psicoSection psicoSection--soft">
          <div className="psicoSection__inner psicoSection__inner--center">
            <p className="psicoText__lead">
              A veces dar el primer paso es lo más difícil. Estamos aquí para acompañarte,
              escucharte y ayudarte a ordenar lo que estás viviendo.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
