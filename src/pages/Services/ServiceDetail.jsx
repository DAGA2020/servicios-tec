import { Link, useParams } from "react-router-dom";

const SERVICE_DETAIL = {
  redes: {
    title: "Redes y cableado",
    content: [
      "Levantamiento de requerimientos y diagnóstico.",
      "Diseño de direccionamiento y segmentación (VLANs si aplica).",
      "Implementación, pruebas y documentación.",
    ],
  },
  soporte: {
    title: "Soporte técnico",
    content: [
      "Mantenimiento preventivo/correctivo.",
      "Optimización de rendimiento y limpieza de software.",
      "Recomendaciones y plan de soporte.",
    ],
  },
  seguridad: {
    title: "Seguridad informática",
    content: [
      "Buenas prácticas y hardening básico.",
      "Revisión de accesos y configuración mínima segura.",
      "Reporte de hallazgos y acciones sugeridas.",
    ],
  },
  web: {
    title: "Desarrollo web",
    content: [
      "Construcción de SPA con React.",
      "Formularios y validaciones básicas.",
      "Mejoras de UI/UX y responsive.",
    ],
  },
};

function ServiceDetail() {
  const { id } = useParams();
  const service = SERVICE_DETAIL[id];

  if (!service) {
    return (
      <section className="container">
        <h1>Servicio no encontrado</h1>
        <p>El servicio solicitado no existe o fue eliminado.</p>
        <Link className="btn" to="/servicios">
          Volver a servicios
        </Link>
      </section>
    );
  }

  return (
    <section className="container">
      <h1>{service.title}</h1>
      <p>
        Detalle del servicio: <strong>{id}</strong>
      </p>

      <ul>
        {service.content.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="actions">
        <Link className="btn" to="/servicios">
          Volver al catálogo
        </Link>
      </div>
    </section>
  );
}

export default ServiceDetail;
