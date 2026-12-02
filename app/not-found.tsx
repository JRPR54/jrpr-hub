import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="cta-box">
          <div className="brand-mark" style={{ marginBottom: 12 }}>
            <span className="brand-jr">JR</span>
            <span className="brand-pr">PR</span>
          </div>
          <h1>404</h1>
          <p>No encontramos esa página. Puedes volver al inicio de JRPR Hub.</p>
          <Link className="btn btn-gold" href="/">Volver al inicio</Link>
        </div>
      </div>
    </section>
  );
}
