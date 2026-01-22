import { Link } from "react-router-dom";
import heroImg from "../assets/tech.png";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__left">
          <p className="hero__badge">Servicios TI · Entrega documentada · Soporte</p>

          <h1 className="hero__title">Tecnología aplicada, con resultados verificables</h1>

          <p className="hero__subtitle">
            Soluciones en redes, soporte, seguridad y desarrollo web, ejecutadas con método,
            evidencia y soporte posterior.
          </p>

          <div className="actions">
            <Link className="btn" to="/servicios">Ver servicios</Link>
            <Link className="btn btn--ghost" to="/contacto">Solicitar contacto</Link>
          </div>
        </div>

        <div className="hero__image">
          <img src={heroImg} alt="TechServices - Banner principal" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
