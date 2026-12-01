function Contact() {
  return (
    <main className="container page">
      <h2 className="section-title">Contact</h2>

      <p className="section-description">
        Institut Supérieur d'Informatique de Mahdia (ISIMA)
      </p>

      <div className="page-text">
        <p>
          <strong>Adresse :</strong> Route de Réjiche, 5121 Mahdia, Tunisie
        </p>
        <p>
          <strong>Téléphone :</strong>{" "}
          <a href="tel:+21673612600">+216 73 612 600</a>
        </p>
        <p>
          <strong>Email :</strong>{" "}
          <a href="mailto:contact@isima.rnu.tn">contact@isima.rnu.tn</a>
        </p>
      </div>
    </main>
  );
}

export default Contact;
