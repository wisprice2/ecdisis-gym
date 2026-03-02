import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dumbbell, Clock, Users, Flame, Leaf, Activity, Check, ArrowRight, Menu, X } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    gsap.context(() => {
      // Hero animations
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.3
      })

      gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8
      })

      // Features animation
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: '.features',
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })

      // Manifesto animation
      gsap.from('.manifesto-line', {
        scrollTrigger: {
          trigger: '.manifesto',
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      })

      // Pricing cards
      gsap.from('.pricing-card', {
        scrollTrigger: {
          trigger: '.pricing',
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      })
    })

    return () => gsap.context(() => {}).revert()
  }, [])

  return (
    <div className="min-h-screen bg-cream">
      {/* Noise Overlay */}
      <div className="noise-overlay"></div>

      {/* Navbar */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg border border-moss/10' 
          : 'bg-transparent'
      }`}>
        <div className={`px-8 py-4 rounded-full flex items-center gap-8 ${
          scrolled ? 'text-moss' : 'text-white'
        }`}>
          <div className="font-outfit font-bold text-2xl tracking-tight">
            ECDISIS<span className="text-clay">.</span>
          </div>
          <div className="hidden md:flex items-center gap-6 font-jakarta text-sm font-medium">
            <a href="#inicio" className="hover:text-clay transition-colors">INICIO</a>
            <a href="#entrenamiento" className="hover:text-clay transition-colors">ENTRENAMIENTO</a>
            <a href="#planes" className="hover:text-clay transition-colors">PLANES</a>
            <a href="#contacto" className="hover:text-clay transition-colors">CONTACTO</a>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-cream pt-24 px-8">
          <div className="flex flex-col gap-6 font-jakarta text-xl">
            <a href="#inicio" onClick={() => setMobileMenuOpen(false)}>INICIO</a>
            <a href="#entrenamiento" onClick={() => setMobileMenuOpen(false)}>ENTRENAMIENTO</a>
            <a href="#planes" onClick={() => setMobileMenuOpen(false)}>PLANES</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)}>CONTACTO</a>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="inicio" className="relative h-screen flex items-end justify-start px-8 md:px-20 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-moss via-moss/60 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920" 
          alt="Gym background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-3xl">
          <h1 className="hero-title font-jakarta text-5xl md:text-8xl font-bold text-cream leading-tight">
            <span className="block">Transforma tu</span>
            <span className="block font-cormorant italic text-clay text-6xl md:text-9xl">FUERZA</span>
          </h1>
          <p className="hero-subtitle mt-6 text-cream/80 text-lg md:text-xl font-light max-w-xl">
            El gym de Chiguayante donde la disciplina encuentra su evolución. 
            Entrena con los mejores.
          </p>
          <a href="#contacto" className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-clay text-cream font-jakarta font-semibold rounded-full hover:bg-clay/90 transition-all hover:scale-105">
            EMPEZAR AHORA <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="entrenamiento" className="features py-24 px-8 md:px-20 bg-cream">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-charcoal text-center mb-16">
            ¿Por qué <span className="font-cormorant italic text-clay">Ecdisis</span>?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="feature-card bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-moss/10">
              <div className="w-16 h-16 bg-moss/10 rounded-2xl flex items-center justify-center mb-6">
                <Dumbbell className="text-moss" size={32} />
              </div>
              <h3 className="font-jakarta text-xl font-bold text-charcoal mb-3">Equipo Premium</h3>
              <p className="text-charcoal/60 font-light">Máquinas de última generación para un entrenamiento efectivo y seguro.</p>
            </div>

            <div className="feature-card bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-moss/10">
              <div className="w-16 h-16 bg-moss/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="text-moss" size={32} />
              </div>
              <h3 className="font-jakarta text-xl font-bold text-charcoal mb-3">Entrenadores Certificados</h3>
              <p className="text-charcoal/60 font-light">Profesionales capacitados para guiarte en cada paso de tu evolución.</p>
            </div>

            <div className="feature-card bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-moss/10">
              <div className="w-16 h-16 bg-moss/10 rounded-2xl flex items-center justify-center mb-6">
                <Activity className="text-moss" size={32} />
              </div>
              <h3 className="font-jakarta text-xl font-bold text-charcoal mb-3">Horarios Flexibles</h3>
              <p className="text-charcoal/60 font-light">Abierto 24/7 para que entrenes cuando quieras, a tu ritmo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="manifesto py-32 px-8 md:px-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920" alt="Texture" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="manifesto-line font-jakarta text-2xl md:text-4xl font-bold text-cream leading-relaxed">
            "Lo normal es preguntarse <span className='text-moss'>¿qué va mal?</span>"
          </p>
          <p className="manifesto-line font-cormorant italic text-3xl md:text-5xl text-clay mt-8">
            Nosotros preguntamos: <span className="text-cream">¿qué se puede optimizar?</span>
          </p>
          <p className="manifesto-line mt-10 text-cream/60 font-light text-lg max-w-2xl mx-auto">
            En Ecdisis creemos que cada entrenamiento es una oportunidad de evolución. 
            Como la muda de los artrópodos, shed your limits.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-8 md:px-20 bg-cream">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-charcoal text-center mb-16">
            Servicios <span className="font-cormorant italic text-clay">Exclusivos</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Dumbbell, title: 'Musculación', desc: 'Peso libre y máquinas' },
              { icon: Flame, title: 'Cardio', desc: 'Cintas, bikes y elípticas' },
              { icon: Users, title: 'Clases Grupales', desc: 'Spinning, yoga, functional' },
              { icon: Leaf, title: 'Nutrición', desc: 'Planes alimentarios' },
              { icon: Clock, title: '24/7', desc: 'Acceso siempre abierto' },
              { icon: Activity, title: 'Sauna', desc: 'Recuperación y relajación' },
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-moss/10 hover:border-clay/30 transition-all group">
                <service.icon className="text-moss mb-4 group-hover:text-clay transition-colors" size={28} />
                <h3 className="font-jakarta font-bold text-charcoal">{service.title}</h3>
                <p className="text-charcoal/50 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="planes" className="pricing py-24 px-8 md:px-20 bg-charcoal">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-cream text-center mb-16">
            Planes <span className="font-cormorant italic text-clay">Adaptados</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Plan Básico */}
            <div className="pricing-card bg-white/5 backdrop-blur rounded-3xl p-8 border border-white/10">
              <h3 className="font-jakarta text-xl font-bold text-cream">Básico</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-cream">$35.000</span>
                <span className="text-cream/50">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Acceso a máquinas', 'Zona cardio', 'Horario regular'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-cream/70">
                    <Check size={16} className="text-clay" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full border border-cream/30 text-cream font-jakarta font-semibold hover:bg-cream hover:text-charcoal transition-all">
                Elegir Plan
              </button>
            </div>

            {/* Plan Destacado */}
            <div className="pricing-card bg-moss rounded-3xl p-8 transform scale-105">
              <div className="inline-block px-3 py-1 bg-clay text-cream text-xs font-jakarta font-bold rounded-full mb-4">
                POPULAR
              </div>
              <h3 className="font-jakarta text-xl font-bold text-cream">Premium</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-cream">$55.000</span>
                <span className="text-cream/70">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Acceso total 24/7', 'Clases ilimitadas', 'Entrenador personal', 'Sauna included'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-cream">
                    <Check size={16} className="text-clay" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-clay text-cream font-jakarta font-bold hover:bg-clay/90 transition-all hover:scale-105">
                Elegir Plan
              </button>
            </div>

            {/* Plan Flex */}
            <div className="pricing-card bg-white/5 backdrop-blur rounded-3xl p-8 border border-white/10">
              <h3 className="font-jakarta text-xl font-bold text-cream">Flex</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-cream">$45.000</span>
                <span className="text-cream/50">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Acceso total', '5 clases grupales/mes', 'Nutrición básica'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-cream/70">
                    <Check size={16} className="text-clay" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full border border-cream/30 text-cream font-jakarta font-semibold hover:bg-cream hover:text-charcoal transition-all">
                Elegir Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 px-8 md:px-20 bg-cream">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-jakarta text-4xl md:text-5xl font-bold text-charcoal mb-8">
            ¿Listo para <span className="font-cormorant italic text-clay">evolucionar</span>?
          </h2>
          <p className="text-charcoal/60 mb-10">
            Chiguayante, Concepción. Contáctanos para más información.
          </p>
          <form className="space-y-4">
            <input 
              type="text" 
              placeholder="Tu nombre"
              className="w-full px-6 py-4 rounded-2xl bg-white border border-moss/20 focus:border-clay outline-none transition-colors"
            />
            <input 
              type="email" 
              placeholder="Tu email"
              className="w-full px-6 py-4 rounded-2xl bg-white border border-moss/20 focus:border-clay outline-none transition-colors"
            />
            <textarea 
              placeholder="Tu mensaje"
              rows="4"
              className="w-full px-6 py-4 rounded-2xl bg-white border border-moss/20 focus:border-clay outline-none transition-colors resize-none"
            ></textarea>
            <button className="w-full py-4 bg-moss text-cream font-jakarta font-bold rounded-2xl hover:bg-moss/90 transition-all hover:scale-105">
              ENVIAR MENSAJE
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal py-12 px-8 md:px-20 rounded-t-[3rem]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-outfit font-bold text-3xl text-cream">
            ECDISIS<span className="text-clay">.</span>
          </div>
          <div className="flex items-center gap-6 text-cream/60 font-jakarta text-sm">
            <a href="#" className="hover:text-clay transition-colors">Instagram</a>
            <a href="#" className="hover:text-clay transition-colors">Facebook</a>
            <a href="#" className="hover:text-clay transition-colors">TikTok</a>
          </div>
          <div className="flex items-center gap-2 text-cream/40 font-mono text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-dot"></span>
            Sistema operativo: Activo
          </div>
        </div>
        <div className="text-center mt-8 text-cream/30 text-sm">
          © 2026 Ecdisis Gym Chiguayante. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}

export default App
