import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container">
      <h1>404 - Página no encontrada</h1>
      <p>La ruta a la que intentaste acceder no existe.</p>
      <Link className="btn" to="/">
        Ir al inicio
      </Link>
    </section>
  );
}

export default NotFound;
