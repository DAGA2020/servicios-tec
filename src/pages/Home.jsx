import { Link } from "react-router-dom";
import Hero from "../components/Hero";

import redesImg from "../assets/tecnologia.jpg";
import soporteImg from "../assets/soporte.jpg";
import seguridadImg from "../assets/nuevas-tecnologias.png";

function Home() {
  return (
    <>
      <Hero />

      {/* Bloque de valor */}
      <section className="container">
        <div className="sectionHead">
          <div>
            <h2>Qué puedes esperar</h2>
            <p className="muted">
              Un servicio técnico con estructura, evidencia y comunicación clara.
            </p>
          </div>
        </div>

        <div className="grid">
          <article className="card">
            <h3 className="card__title">Diagnóstico claro</h3>
            <p className="card__text">
              Identificamos causa raíz, alcance y prioridad antes de intervenir.
            </p>
          </article>

          <article className="card">
            <h3 className="card__title">Implementación ordenada</h3>
            <p className="card__text">
              Aplicamos buenas prácticas, pruebas y control básico de cambios.
            </p>
          </article>

          <article className="card">
            <h3 className="card__title">Entrega documentada</h3>
            <p className="card__text">
              Evidencia de trabajo, checklist y recomendaciones para continuidad.
            </p>
          </article>
        </div>

        <div className="actions" style={{ marginTop: 14 }}>
          <Link className="btn" to="/servicios">Explorar catálogo</Link>
          <Link className="btn btn--ghost" to="/acerca">Conocer el proyecto</Link>
        </div>
      </section>

      {/* Servicios principales (CON IMÁGENES) */}
      <section className="container">
        <div className="sectionHead">
          <div>
            <h2>Servicios principales</h2>
            <p className="muted">
              Selecciona un servicio para ver su alcance, entregables y detalle.
            </p>
          </div>
          <Link className="btn" to="/servicios">Ver catálogo</Link>
        </div>

        <div className="grid">
          <article className="card">
            <img className="card__img" src={redesImg} alt="Redes y conectividad" />
            <h3 className="card__title">Redes y conectividad</h3>
            <p className="card__text">
              Diagnóstico, segmentación y documentación de infraestructura de red.
            </p>
            <Link className="btn btn--ghost" to="/servicios/redes">Ver detalle</Link>
          </article>

          <article className="card">
            <img className="card__img" src={soporteImg} alt="Soporte técnico" />
            <h3 className="card__title">Soporte técnico</h3>
            <p className="card__text">
              Mantenimiento, optimización y acompañamiento operativo.
            </p>
            <Link className="btn btn--ghost" to="/servicios/soporte">Ver detalle</Link>
          </article>

          <article className="card">
            <img className="card__img" src={seguridadImg} alt="Seguridad informática" />
            <h3 className="card__title">Seguridad informática</h3>
            <p className="card__text">
              Buenas prácticas, control de accesos y recomendaciones de seguridad.
            </p>
            <Link className="btn btn--ghost" to="/servicios/seguridad">Ver detalle</Link>
          </article>
        </div>
      </section>

      {/* Proceso */}
      <section className="container">
        <div className="panel">
          <div className="sectionHead">
            <div>
              <h2>Cómo trabajamos</h2>
              <p className="muted">
                Un flujo simple para asegurar resultados y trazabilidad.
              </p>
            </div>
          </div>

          <div className="steps">
            <div className="step">
              <span className="step__num">1</span>
              <div>
                <h4 className="step__title">Diagnóstico</h4>
                <p className="muted">Requerimientos, alcance y criterios de aceptación.</p>
              </div>
            </div>

            <div className="step">
              <span className="step__num">2</span>
              <div>
                <h4 className="step__title">Propuesta</h4>
                <p className="muted">Plan, entregables, tiempos y riesgos.</p>
              </div>
            </div>

            <div className="step">
              <span className="step__num">3</span>
              <div>
                <h4 className="step__title">Implementación</h4>
                <p className="muted">Ejecución con pruebas y validación funcional.</p>
              </div>
            </div>

            <div className="step">
              <span className="step__num">4</span>
              <div>
                <h4 className="step__title">Entrega</h4>
                <p className="muted">Evidencia, documentación y soporte posterior.</p>
              </div>
            </div>
          </div>

          <div className="actions">
            <Link className="btn" to="/contacto">Pedir contacto</Link>
            <Link className="btn btn--ghost" to="/servicios">Ver servicios</Link>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="container">
        <div className="cta">
          <div>
            <h2>Listo para iniciar</h2>
            <p className="muted">
              Revisa el catálogo de servicios o escríbenos para una propuesta.
            </p>
          </div>
          <div className="actions">
            <Link className="btn" to="/servicios">Catálogo</Link>
            <Link className="btn btn--ghost" to="/contacto">Contacto</Link>
          </div>
        </div>
      </section>

      {/* Información académica (AL FINAL) */}
      <section className="container">
        <div className="academicCard">
          <h3>Universidad de las Fuerzas Armadas ESPE</h3>
          <p className="academicSubtitle">Grupo 2 – Proyecto académico</p>

          <hr />

          <p><strong>Integrantes:</strong></p>

          <ul className="academicList">
            <li>Daniel Chavez</li>
            <li>Carlos Meneses</li>
            <li>Maribel Amaguaña</li>
            <li>Darwin Ganan</li>
            <li>Jhon Aucanzhala</li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default Home;
