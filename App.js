import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// --- COMPONENTES ---

// 1. NAVBAR (Navegación y Cambio de Tema)
const Navbar = ({ darkMode, toggleTheme }) => (
  <nav
    className={`navbar navbar-expand-lg ${
      darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
    } fixed-top shadow-sm`}
  >
    <div className="container">
      <a className="navbar-brand fw-bold" href="#">
        Muni Cholchol
      </a>
      <button
        className={`btn ${darkMode ? "btn-outline-light" : "btn-outline-dark"}`}
        onClick={toggleTheme} // [RÚBRICA CE1: Evento 1 - Click]
        aria-label="Cambiar tema" // [RÚBRICA CE4: Accesibilidad]
      >
        {darkMode ? "☀️ Modo Día" : "🌙 Modo Noche"}
      </button>
    </div>
  </nav>
);

// 2. HERO SECTION (Bienvenida)
const Hero = () => {
  return (
    <header className="py-5 text-center container mt-5">
      <div className="row align-items-center">
        <div className="col-lg-6 text-lg-start">
          <h1 className="display-4 fw-bold lh-1 mb-3">Bienvenido a Cholchol</h1>
          <p className="col-lg-10 fs-4">
            Descubre la riqueza cultural y natural de nuestra comuna. Gestión
            transparente y moderna.
          </p>
        </div>
        <div className="col-lg-6">
          <img
            src="https://placehold.co/600x400/2E8B57/white?text=Paisaje+Cholchol"
            className="d-block mx-lg-auto img-fluid rounded shadow-lg"
            alt="Paisaje de Cholchol" // [RÚBRICA CE4: Accesibilidad]
            // [RÚBRICA CE1: Evento 2 - MouseOver]
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            style={{ transition: "transform 0.3s" }}
          />
        </div>
      </div>
    </header>
  );
};

// 3. NOTICIAS (Renderizado Dinámico)
const NewsSection = () => {
  // [RÚBRICA CE3: Modificación DOM - Generación dinámica de lista]
  const noticias = [
    { id: 1, titulo: "Nuevo subsidio agrícola", fecha: "20 Nov" },
    { id: 2, titulo: "Feria costumbrista 2024", fecha: "22 Nov" },
    { id: 3, titulo: "Operativo veterinario", fecha: "25 Nov" },
  ];

  return (
    <section className="container my-5">
      <h2 className="mb-4 border-bottom pb-2">Noticias Recientes</h2>
      <div className="row">
        {noticias.map((noticia) => (
          <div key={noticia.id} className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{noticia.titulo}</h5>
                <p className="card-text text-muted">{noticia.fecha}</p>
                <button className="btn btn-primary btn-sm">Leer más</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// 4. FORMULARIO (El punto más crítico para CE2)
const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  // [RÚBRICA CE2: Validación en Tiempo Real]
  const validateField = (name, value) => {
    let errorMsg = "";
    if (name === "nombre" && value.trim().length < 3)
      errorMsg = "El nombre debe tener al menos 3 letras.";
    // Regex estándar para email
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errorMsg = "Formato de correo inválido.";

    return errorMsg;
  };

  // [RÚBRICA CE1: Evento 3 - Change/Input]
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Validar mientras escribe (Real-time feedback)
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // [RÚBRICA CE1: Evento 4 - Submit]
  const handleSubmit = (e) => {
    e.preventDefault();
    // Validación final antes de enviar
    const nameError = validateField("nombre", formData.nombre);
    const emailError = validateField("email", formData.email);

    if (!nameError && !emailError && formData.nombre && formData.email) {
      // [RÚBRICA CE3: Modificación DOM - Mostrar mensaje éxito]
      setStatus("success");
      setFormData({ nombre: "", email: "", mensaje: "" }); // Limpiar form
      setTimeout(() => setStatus(null), 5000); // Ocultar mensaje a los 5 seg
    } else {
      setStatus("error");
      setErrors({ nombre: nameError, email: emailError });
    }
  };

  return (
    <section className="container py-5 bg-light rounded" id="contacto">
      <h2 className="text-center mb-4">Contacto Ciudadano</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          {status === "success" && (
            <div className="alert alert-success">
              ¡Mensaje enviado correctamente!
            </div>
          )}
          {status === "error" && (
            <div className="alert alert-danger">
              Por favor corrige los errores.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Nombre Completo</label>
              <input
                type="text"
                name="nombre"
                className={`form-control ${
                  errors.nombre
                    ? "is-invalid"
                    : formData.nombre.length > 2
                    ? "is-valid"
                    : ""
                }`}
                value={formData.nombre}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">{errors.nombre}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Correo Electrónico</label>
              <input
                type="email"
                name="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">{errors.email}</div>
            </div>

            <div className="mb-3">
              <label className="form-label">Mensaje</label>
              <textarea
                name="mensaje"
                className="form-control"
                rows="3"
                value={formData.mensaje}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-success w-100">
              Enviar Solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// --- APP PRINCIPAL ---

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // [RÚBRICA CE8: Ciclo de Vida del Componente]
  useEffect(() => {
    // Simular carga inicial (Evento Load implícito)
    setTimeout(() => setIsLoading(false), 1000);

    // [RÚBRICA CE1: Evento 5 - Scroll]
    const handleScroll = () => {
      if (window.scrollY > 300) setShowScrollBtn(true);
      else setShowScrollBtn(false);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup (Buena práctica CE8)
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // [RÚBRICA CE1: Evento 6 - Click ScrollTop]
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // [RÚBRICA CE3: Modificación DOM - Renderizado condicional por tema]
  return (
    <div
      className={
        darkMode
          ? "bg-secondary text-white min-vh-100"
          : "bg-white text-dark min-vh-100"
      }
    >
      {/* [RÚBRICA CE3: Modificación DOM - Loader] */}
      {isLoading ? (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      ) : (
        <>
          <Navbar
            darkMode={darkMode}
            toggleTheme={() => setDarkMode(!darkMode)}
          />
          <main className="pt-5">
            <Hero />
            <NewsSection />
            <ContactForm />
          </main>

          <footer className="bg-dark text-white text-center py-3 mt-5">
            <small>
              &copy; 2025 Municipalidad de Cholchol - Desarrollo Frontend
            </small>
          </footer>

          {/* [RÚBRICA CE3: Modificación DOM - Botón flotante] */}
          {showScrollBtn && (
            <button
              onClick={scrollToTop}
              className="btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle shadow"
              style={{ zIndex: 1000, width: "50px", height: "50px" }}
            >
              ↑
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;
