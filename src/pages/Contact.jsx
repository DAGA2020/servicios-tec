const Contact = () => {
  return (
    <section className="panel" style={{ marginTop: 18 }}>
      <h1>Contacto</h1>
      <p style={{ color: "var(--muted)" }}>
        Canal oficial para solicitudes de soporte, implementación o asesoría.
      </p>

      <form style={{ display: "grid", gap: 10, maxWidth: 520 }}>
        <label>
          Nombre
          <input style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid rgba(255,255,255,.15)", background:"rgba(255,255,255,.05)", color:"inherit" }} />
        </label>
        <label>
          Correo
          <input style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid rgba(255,255,255,.15)", background:"rgba(255,255,255,.05)", color:"inherit" }} />
        </label>
        <label>
          Mensaje
          <textarea rows="4" style={{ width:"100%", padding:10, borderRadius:10, border:"1px solid rgba(255,255,255,.15)", background:"rgba(255,255,255,.05)", color:"inherit" }} />
        </label>

        <button className="btn" type="button">Enviar</button>
      </form>
    </section>
  );
};

export default Contact;
