import { Link } from "react-router-dom";

function ServiceCard({ id, title, description }) {
  return (
    <article className="card">
      <h3 className="card__title">{title}</h3>
      <p className="card__text">{description}</p>

      <Link className="btn" to={`/servicios/${id}`}>
        Ver más
      </Link>
    </article>
  );
}

export default ServiceCard;

