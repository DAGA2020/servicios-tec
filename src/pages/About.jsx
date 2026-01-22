const About = () => {
  return (
    <section className="panel" style={{ marginTop: 18 }}>
      <h1>Acerca</h1>
      <p style={{ color: "var(--muted)" }}>
        Esta SPA fue construida con React + React Router, aplicando layout persistente,
        rutas anidadas, navegación con NavLink/Link, parámetros y manejo de 404.
      </p>
    </section>
  );
};

export default About;
