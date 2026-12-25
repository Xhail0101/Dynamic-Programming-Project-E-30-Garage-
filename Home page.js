import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="subtitle">WELCOME TO E-30 GARAGE</p>

          <h1>
            YOUR CAR
            <br />
            DESERVES THE BEST.
          </h1>

          <p className="description">
            Professional car maintenance and repair services.
            We take care of your car with quality and trust.
          </p>

          <Link href="/services" className="main-btn">
            Explore Our Services
          </Link>
        </div>
      </section>

      <section className="about">
        <p className="subtitle">WHO WE ARE</p>
        <h2>More Than Just A Garage</h2>
        <p>
          E-30 Garage provides reliable car maintenance
          and professional automotive services in Cairo.
        </p>
      </section>

      <section className="home-services">
        <p className="subtitle">WHAT WE OFFER</p>
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <h3>Engine Maintenance</h3>
            <p>Professional engine inspection and maintenance.</p>
          </div>

          <div className="service-card">
            <h3>Brake Service</h3>
            <p>Complete brake inspection and repair.</p>
          </div>

          <div className="service-card">
            <h3>Oil Change</h3>
            <p>High-quality engine oil replacement.</p>
          </div>
        </div>

        <Link href="/services" className="main-btn">
          View All Services
        </Link>
      </section>
    </main>
  );
}
