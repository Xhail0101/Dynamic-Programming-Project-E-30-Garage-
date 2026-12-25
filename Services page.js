const services = [
    {
      id: 1,
      name: "Engine Oil Change",
      description: "Engine oil replacement and filter check.",
      price: "500 - 900 EGP",
    },
    {
      id: 2,
      name: "Brake Service",
      description: "Brake inspection and maintenance.",
      price: "700 - 1500 EGP",
    },
    {
      id: 3,
      name: "Car Inspection",
      description: "Complete vehicle inspection.",
      price: "300 EGP",
    },
    {
      id: 4,
      name: "Battery Replacement",
      description: "Car battery testing and replacement.",
      price: "1500 - 3000 EGP",
    },
    {
      id: 5,
      name: "Tire Service",
      description: "Tire inspection and maintenance.",
      price: "250 - 600 EGP",
    },
    {
      id: 6,
      name: "AC Maintenance",
      description: "Car air conditioning maintenance.",
      price: "500 - 1200 EGP",
    },
  ];
  
  export default function Services() {
    return (
      <main className="page-container">
        <div className="page-heading">
          <p className="subtitle">WHAT WE DO</p>
          <h1>Our Services</h1>
          <p>Professional services for your vehicle.</p>
        </div>
  
        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <span className="service-number">
                0{service.id}
              </span>
  
              <h2>{service.name}</h2>
  
              <p>{service.description}</p>
  
              <h3>{service.price}</h3>
            </div>
          ))}
        </div>
      </main>
    );
  }
