import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import './index.css';

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showWspSelector, setShowWspSelector] = useState(false);
  const [wspMessage, setWspMessage] = useState('');
  const [wspLines, setWspLines] = useState([
    { name: 'Luis', number: '5491126407655', label: '+54 9 11 2640-7655' },
    { name: 'Mabel', number: '5493513506834', label: '+54 9 3513 50-6834' }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openWspSelector = (message = '') => {
    setWspMessage(message);
    setShowWspSelector(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    const nombre = (formData.get('nombre') || '').trim();
    const email = (formData.get('email') || '').trim();
    const telefono = (formData.get('telefono') || '').trim();
    const mensaje = (formData.get('mensaje') || '').trim();

    // Prevent submission of empty or whitespace-only inputs
    if (!nombre || !email || !telefono || !mensaje) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    const data = { nombre, email, telefono, mensaje };

    try {
      const response = await fetch("https://formsubmit.co/ajax/lumarepuestospesados@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setSubmitStatus('success');
        e.target.reset(); // Reset form inputs on success
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Shuffle WhatsApp lines randomly on load to balance the query load
    setWspLines(prev => {
      const shuffled = [...prev];
      if (Math.random() < 0.5) {
        return [shuffled[1], shuffled[0]];
      }
      return shuffled;
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowWspSelector(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? 'glass' : ''} ${mobileMenuOpen ? 'menu-active' : ''}`}>
        <div className="container">
          <div className="logo-container">
            <a href="/">
              <img src="/logo.jpeg" alt="LUMA REPUESTOS PESADOS" />
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="nav-links desktop-nav">
            <a href="#">Inicio</a>
            <a href="#productos">Productos</a>
            <a href="#marcas">Marcas</a>
            <a href="#contacto">Contacto</a>
            <button onClick={() => openWspSelector()} className="nav-wsp-btn" title="Contactar por WhatsApp">
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </button>
            <a href="https://www.instagram.com/lumarepuestospesados/" target="_blank" rel="noreferrer" className="nav-ig-btn" title="Seguinos en Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href="https://maps.app.goo.gl/ANe4WEeSgHUVZQkV7" target="_blank" rel="noreferrer" className="nav-maps-btn" title="Ver ubicación en Google Maps">
              <MapPin size={20} />
            </a>
          </nav>

          {/* Mobile Navigation Toggle and Action Buttons */}
          <div className="mobile-nav-toggle-container">
            <button onClick={() => openWspSelector()} className="nav-wsp-btn icon-only" title="WhatsApp" aria-label="Abrir WhatsApp">
              <MessageCircle size={18} />
            </button>
            <a href="https://www.instagram.com/lumarepuestospesados/" target="_blank" rel="noreferrer" className="nav-ig-btn" title="Instagram" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href="https://maps.app.goo.gl/ANe4WEeSgHUVZQkV7" target="_blank" rel="noreferrer" className="nav-maps-btn" title="Google Maps" aria-label="Google Maps">
              <MapPin size={20} />
            </a>
            <button className="burger-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menú de navegación" aria-expanded={mobileMenuOpen}>
              {mobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <nav className="mobile-menu-links">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Inicio</a>
            <a href="#productos" onClick={() => setMobileMenuOpen(false)}>Productos</a>
            <a href="#marcas" onClick={() => setMobileMenuOpen(false)}>Marcas</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)}>Contacto</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-overlay"></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="hero-content">
              <h1 className="hero-title uppercase">
                <span className="brand-name">Luma</span>
                <span className="niche-name">Repuestos Pesados</span>
              </h1>
              <div className="divider"></div>
              
              <div style={{ color: '#f1f5f9', fontWeight: '500', textShadow: '0 2px 5px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                <p style={{ marginBottom: 0 }}>Con más de 15 años de trayectoria en el Rubro, nos dedicamos exclusivamente a la provisión integral de repuestos multimarca para camiones, acoplados y semirremolques. Nos enfocamos en ofrecer un catálogo completo con stock permanente y soluciones reales para el transporte de carga.</p>
                <p style={{ marginBottom: 0 }}>Entendemos las exigencias de la ruta y la importancia de mantener tus unidades operativas. Por eso, combinamos repuestos de alta calidad con un asesoramiento técnico especializado para garantizar que cada consulta se traduzca en seguridad, eficiencia y confianza para tu negocio.</p>
              </div>
            </div>
          </div>
        </section>

        {/* El wrapper content-wrapper tiene fondo casi opaco para tapar la foto fija pero dejarla "respirar" */}
        <div className="content-wrapper">
          <section id="productos" className="container" style={{ padding: '5rem 2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Líneas de Comercialización</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
                Proveemos soluciones integrales con repuestos originales y alternativos de la más alta calidad para asegurar el rendimiento de su flota.
              </p>
            </div>
            
            <div className="category-grid">
              {/* Producto 1 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/pulmones.webp" alt="Pulmones de freno" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Pulmones de freno</h3>
                  <p>Componentes de alta resistencia diseñados para soportar el trabajo exigente del transporte de carga. Asegurá una respuesta de frenado inmediata y segura</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Pulmones de freno')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 2 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/fuelle2.jpeg" alt="Fuelles de suspensión" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Fuelles de suspensión</h3>
                  <p>Máxima estabilidad y absorción de impactos para línea pesada. Fabricado en caucho reforzado de alta durabilidad para garantizar un transporte seguro bajo cualquier condición de carga.</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Fuelles de suspensión')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 3 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/registro_freno.png" alt="Registros de freno" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Registros de freno</h3>
                  <p>Garantizá una regulación precisa y un frenado óptimo en tu unidad. Componentes de alta resistencia diseñados para mantener el sistema de frenos siempre a punto y seguro en ruta.</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Registros de freno')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 4 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/reparacion.png" alt="Reparaciones quinta rueda" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Reparaciones quinta rueda</h3>
                  <p>Componentes de alta resistencia para el sistema de enganche de tu camión. Asegurá un acople firme, seguro y libre de juego en ruta con repuestos de calidad</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Reparaciones de quinta rueda')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 5 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/ruleman.png" alt="Rulemanes" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Rulemanes</h3>
                  <p>Contamos con stock de rulemanes de rueda (cónicos y de la línea Boero) para camiones y acoplados. Alta durabilidad bajo condiciones de carga extrema. Consultá por tu código o modelo</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Rulemanes')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 6 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/valvula.png" alt="Válvulas" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Válvulas</h3>
                  <p>Asegurá el control preciso del sistema de estacionamiento de tu unidad. Válvula de alta resistencia diseñada para garantizar un bloqueo y desbloqueo seguro y confiable en vehículos de línea pesada.</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Válvulas')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>

              {/* Producto 7 */}
              <div className="category-card">
                <div className="category-img">
                  <img src="/electrovalvula.jpeg" alt="Electroválvulas" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                  <div className="img-placeholder" style={{ display: 'none', background: '#e2e8f0', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: '500' }}>Cargar Imagen</div>
                </div>
                <div className="category-info">
                  <h3>Electroválvulas</h3>
                  <p>Componente de alta precisión para la automatización de circuitos de aire en tu unidad. Ideal para el transporte pesado y sistemas neumáticos exigentes. Consultá por voltajes disponibles</p>
                  <button onClick={() => openWspSelector('Hola, quisiera consultar sobre Electroválvulas')} className="btn btn-primary">Consultar línea</button>
                </div>
              </div>
            </div>
          </section>

          <section id="marcas" className="container" style={{ padding: '3rem 2rem', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
            <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>Marcas que Representamos</h2>
            <div className="marcas-grid">
              <span className="marca-item">ASTIVIA</span>
              <span className="marca-item">HELVÉTICA</span>
              <span className="marca-item">MALDONADO</span>
              <span className="marca-item">SKF</span>
              <span className="marca-item">FIRESTONE</span>
              <span className="marca-item">JOST</span>
            </div>
          </section>

          <section id="contacto" className="container" style={{ padding: '5rem 2rem' }}>
            <div className="contact-container">
              <div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Contáctenos</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                  Complete el formulario para solicitar una cotización o consultar sobre repuestos específicos. Nuestro equipo le responderá a la brevedad.
                </p>
                <ul style={{ color: 'var(--text-muted)', listStyle: 'none' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <MapPin size={24} color="var(--primary)" /> 
                    <span>
                      <strong>Dirección:</strong><br/>
                      <a href="https://maps.app.goo.gl/ANe4WEeSgHUVZQkV7" target="_blank" rel="noreferrer" className="contact-maps-link">
                        Acanpes 3380
                      </a>
                    </span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <Phone size={24} color="var(--primary)" style={{ marginTop: '0.25rem' }} /> 
                    <div>
                      <strong>Teléfono / WhatsApp:</strong>
                      <div className="contact-wsp-container">
                        {wspLines.map((line) => (
                          <a key={line.name} href={`https://wa.me/${line.number}`} target="_blank" rel="noreferrer" className="contact-wsp-link">
                            <span className="contact-wsp-dot"></span>
                            <span><strong>{line.name}:</strong> {line.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Mail size={24} color="var(--primary)" /> 
                    <span><strong>Email:</strong><br/>
                      <a href="mailto:lumarepuestospesados@gmail.com" className="contact-mail-link">
                        lumarepuestospesados@gmail.com
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="contact-form">
                <form onSubmit={handleFormSubmit}>
                  <input type="text" name="nombre" placeholder="Nombre o Razón Social" required disabled={isSubmitting} aria-label="Nombre o Razón Social" />
                  <input type="email" name="email" placeholder="Correo Electrónico" required disabled={isSubmitting} aria-label="Correo Electrónico" />
                  <input type="text" name="telefono" placeholder="Teléfono" required disabled={isSubmitting} aria-label="Teléfono" />
                  <textarea name="mensaje" rows="5" placeholder="Indique el repuesto, código o maquinaria sobre la que desea consultar..." required disabled={isSubmitting} aria-label="Mensaje de consulta o cotización"></textarea>
                  
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }} disabled={isSubmitting}>
                    {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
                  </button>

                  {submitStatus === 'success' && (
                    <div style={{ marginTop: '1rem', color: '#16a34a', fontSize: '0.9rem', fontWeight: '500', lineHeight: '1.4' }}>
                      ¡Consulta enviada con éxito!<br />
                      <span style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                        <strong>Importante:</strong> Revisa la bandeja de entrada de <strong>lumarepuestospesados@gmail.com</strong> para activar el formulario (solo la primera vez).
                      </span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div style={{ marginTop: '1rem', color: '#dc2626', fontSize: '0.9rem', fontWeight: '500' }}>
                      Ocurrió un error al enviar. Por favor, intenta de nuevo o contáctanos por WhatsApp.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </section>

          <footer className="footer">
            <div className="container">
              <div className="footer-content">
                <div className="footer-col">
                  <img src="/logo.jpeg" alt="Luma Repuestos Pesados" style={{ height: '80px', marginBottom: '1rem', mixBlendMode: 'multiply' }} />
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Experiencia que nos mueve. Especialistas en repuestos de alta calidad para vehículos pesados y maquinaria.
                  </p>
                </div>
                
                <div className="footer-col">
                  <h3>Nuestros Productos</h3>
                  <ul>
                    <li><a href="#productos">Línea de Suspensión</a></li>
                    <li><a href="#productos">Frenos y Accesorios</a></li>
                    <li><a href="#productos">Sistemas de Enganche</a></li>
                    <li><a href="#productos">Iluminación y Eléctrico</a></li>
                  </ul>
                </div>
                
                <div className="footer-col">
                  <h3>La Empresa</h3>
                  <ul>
                    <li><a href="#">Sobre Nosotros</a></li>
                    <li><a href="#marcas">Nuestras Marcas</a></li>
                    <li><a href="#contacto">Atención B2B</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} LUMA REPUESTOS PESADOS. Todos los derechos reservados.</p>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {/* Background Overlay to close popover when clicking outside */}
      {showWspSelector && (
        <div className="wsp-selector-overlay" onClick={() => setShowWspSelector(false)} />
      )}

      {/* WhatsApp Line Selector Popover */}
      <div className={`wsp-selector-wrapper ${showWspSelector ? 'show' : ''}`}>
        <div className="wsp-header">
          <MessageCircle size={24} />
          <div className="wsp-header-info">
            <h4>LUMA Repuestos Pesados</h4>
            <p>Soporte y Ventas por WhatsApp</p>
          </div>
          <button className="wsp-close-btn" onClick={() => setShowWspSelector(false)} aria-label="Cerrar">
            &times;
          </button>
        </div>
        <div className="wsp-body">
          {wspMessage && (
            <div className="wsp-context-msg">
              <strong>Consulta por:</strong> {wspMessage.replace('Hola, quisiera consultar sobre ', '')}
            </div>
          )}
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0', lineHeight: '1.4' }}>
            Selecciona una línea de atención para iniciar tu consulta:
          </p>
          
          {wspLines.map((line) => (
            <div 
              key={line.name}
              className="wsp-line-card" 
              onClick={() => {
                const text = wspMessage || 'Hola, quisiera hacer una consulta.';
                window.open(`https://wa.me/${line.number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
                setShowWspSelector(false);
              }}
            >
              <div className="wsp-line-info">
                <span className="wsp-line-name">{line.name}</span>
                <span className="wsp-line-num">{line.label}</span>
              </div>
              <div className="wsp-status">
                <span className="wsp-status-dot"></span>
                <span>Online</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => openWspSelector()} className="whatsapp-float" aria-label="Abrir WhatsApp">
        <MessageCircle size={32} />
      </button>
    </>
  );
}

export default App;
