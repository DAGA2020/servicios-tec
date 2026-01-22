import ServiceCard from "../components/ServiceCard";

const SERVICES = [
  {
    id: "redes",
    title: "Redes y cableado",
    description: "Diseño, segmentación, pruebas y documentación de red.",
  },
  {
    id: "soporte",
    title: "Soporte técnico",
    description: "Mantenimiento preventivo/correctivo y optimización.",
  },
  {
    id: "seguridad",
    title: "Seguridad informática",
    description: "Buenas prácticas, hardening básico y controles mínimos.",
  },
  {
    id: "web",
    title: "Desarrollo web",
    description: "Sitios SPA, formularios, despliegue y mejoras UI/UX.",
  },
];

function Services() {
  return (
    <section className="container">
      <h1>Servicios</h1>
      <p>
        Catálogo de servicios tecnológicos enfocados en necesidades reales:
        redes, soporte, seguridad y desarrollo web.
      </p>

      <div className="grid">
        {SERVICES.map((s) => (
          <ServiceCard key={s.id} id={s.id} title={s.title} description={s.description} />
        ))}
      </div>
    </section>
  );
}

export default Services;
