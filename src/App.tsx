/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  CreditCard,
  Instagram,
  Facebook,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

// --- Translations & Data ---
const TRANSLATIONS = {
  es: {
    nav: [
      { name: 'Inicio', href: '#inicio' },
      { name: 'Precios', href: '#precios' },
      { name: 'Servicios', href: '#servicios' },
      { name: 'Galería', href: '#galeria' },
      { name: 'Nosotros', href: '#nosotros' },
    ],
    heroSub: "Instalación Profesional en Santo Domingo",
    heroTitle1: "ELEGANCIA EN",
    heroTitle2: "CRISTAL",
    heroDesc: "Precios transparentes, instalación premium y pago contra entrega. Transformamos su espacio con precisión y diseño.",
    slogan: "IMAGÍNALO Y LO HACEMOS",
    btnCatalog: "Ver Catálogo de Precios",
    btnBook: "Agendar Instalación",
    benefits: [
      { title: "Instalación Incluida", desc: "Sin costos ocultos. Servicio completo de principio a fin." },
      { title: "Transporte Seguro", desc: "Cobertura en todo Santo Domingo con máxima protección." },
      { title: "Pago Contra Entrega", desc: "Su tranquilidad es primero. Pague al finalizar el trabajo." }
    ],
    pricesTag: "Inversión Transparente",
    pricesTitle: "Precios según el tamaño",
    pricesDesc: "Catálogo de medidas claras. Sin sorpresas.",
    fixedTitle: "Mamparas Fijas",
    slidingTitle: "Puertas Corredizas",
    specsTitle: "Accesorios y Especificaciones",
    specs: [
      "Medidas entre 110-200cm",
      "Grosor 3/8 pulgada = 10 mm",
      "Accesorios en acero inoxidable",
      "Silicon anti hongos"
    ],
    features: ['Instalación', 'Transporte', 'Frost (Esmerilado)', 'Pago Seguro'],
    btnOrder: "Ordenar por WhatsApp",
    servicesTag: "Nuestra Especialidad",
    servicesTitle: "Servicios de Instalación",
    services: [
      {
        title: "Mamparas de Baño",
        description: "Cristal templado de alta seguridad con herrajes minimalistas. Diseñadas para maximizar la luz y el espacio.",
      },
      {
        title: "Puertas Corredizas",
        description: "Ingeniería de precisión para un deslizamiento silencioso. Ideales para optimizar espacios reducidos con elegancia.",
      },
      {
        title: "Puertas Batientes",
        description: "Apertura clásica con bisagras de acero inoxidable. Un toque de sofisticación atemporal para su cuarto de baño.",
      }
    ],
    galleryTitle: "Portafolio",
    galleryDesc: "La excelencia en cada detalle.",
    aboutQuote: "\"Nuestra misión es elevar el estándar de las instalaciones de baño en Santo Domingo, combinando materiales premium con una ejecución impecable.\"",
    contactTag: "Contacto",
    contactTitle: "Inicie su Proyecto",
    contactDesc: "Estamos a su disposición para asesorarle y brindarle la mejor solución en cristal para su espacio.",
    formName: "Nombre Completo",
    formPhone: "Teléfono",
    formService: "Servicio de Interés",
    formDetails: "Detalles del Proyecto",
    formSubmit: "Enviar Solicitud",
    toolbarSave: "Guardar",
    toolbarEdit: "Editar",
  },
  en: {
    nav: [
      { name: 'Home', href: '#inicio' },
      { name: 'Prices', href: '#precios' },
      { name: 'Services', href: '#servicios' },
      { name: 'Gallery', href: '#galeria' },
      { name: 'About Us', href: '#nosotros' },
    ],
    heroSub: "Professional Installation in Santo Domingo",
    heroTitle1: "ELEGANCE IN",
    heroTitle2: "GLASS",
    heroDesc: "Transparent pricing, premium installation, and payment upon delivery. We transform your space with precision and design.",
    slogan: "IMAGINE IT AND WE MAKE IT",
    btnCatalog: "View Price Catalog",
    btnBook: "Schedule Installation",
    benefits: [
      { title: "Installation Included", desc: "No hidden costs. Full service from start to finish." },
      { title: "Secure Transport", desc: "Coverage throughout Santo Domingo with maximum protection." },
      { title: "Payment on Delivery", desc: "Your peace of mind comes first. Pay when the job is done." }
    ],
    pricesTag: "Transparent Investment",
    pricesTitle: "Prices based on size",
    pricesDesc: "Clear measurement catalog. No surprises.",
    fixedTitle: "Fixed Partitions",
    slidingTitle: "Sliding Doors",
    specsTitle: "Accessories & Specifications",
    specs: [
      "Measurements between 110-200cm",
      "Thickness 3/8 inch = 10 mm",
      "Stainless steel accessories",
      "Anti-fungal silicone"
    ],
    features: ['Installation', 'Transport', 'Frost (Frosted)', 'Secure Payment'],
    btnOrder: "Order via WhatsApp",
    servicesTag: "Our Specialty",
    servicesTitle: "Installation Services",
    services: [
      {
        title: "Shower Partitions",
        description: "High-security tempered glass with minimalist hardware. Designed to maximize light and space.",
      },
      {
        title: "Sliding Doors",
        description: "Precision engineering for silent sliding. Ideal for optimizing small spaces with elegance.",
      },
      {
        title: "Swing Doors",
        description: "Classic opening with stainless steel hinges. A touch of timeless sophistication for your bathroom.",
      }
    ],
    galleryTitle: "Portfolio",
    galleryDesc: "Excellence in every detail.",
    aboutQuote: "\"Our mission is to raise the standard of bathroom installations in Santo Domingo, combining premium materials with flawless execution.\"",
    contactTag: "Contact",
    contactTitle: "Start Your Project",
    contactDesc: "We are at your disposal to advise you and provide the best glass solution for your space.",
    formName: "Full Name",
    formPhone: "Phone",
    formService: "Service of Interest",
    formDetails: "Project Details",
    formSubmit: "Send Request",
    toolbarSave: "Save",
    toolbarEdit: "Edit",
  }
};

const MAMPARAS_FIJAS = [
  { size: "55 x 190 cm", price: 4400 },
  { size: "60 x 190 cm", price: 4400 },
  { size: "70 x 190 cm", price: 4400 },
  { size: "80 x 190 cm", price: 5250 },
  { size: "90 x 190 cm", price: 5500 },
  { size: "100 x 190 cm", price: 5900 },
  { size: "110 x 190 cm", price: 6200 },
  { size: "120 x 190 cm", price: 7500 },
];

const PUERTAS_CORREDIZAS = [
  { size: "Opción 1", price: 19500 },
  { size: "Opción 2", price: 21000 },
];

const SERVICE_IMAGES = [
  "https://servicefloor.com.ar/wp-content/uploads/2025/10/b2/mampara-de-bano-rebatible-transparente-curva-bs4006-80cm-7.webp",
  "https://i.pinimg.com/736x/8b/a6/c1/8ba6c12ee49e8f1b3699e6f12f77c21f.jpg",
  "https://m.media-amazon.com/images/I/71tVS6t17uL.jpg"
];

const GALLERY = [
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/568755246_1485460406069342_745224239867745643_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=Mzc0OTg3Mjg2Njk3NzUwMzE1Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=VLWmvm5Vf-MQ7kNvwGLAjt9&_nc_oc=Adr-lcojvy_gIfG7159dXgGub7aiDTqLha9-NvGdAMvpmNzclctHH_1kXmdbj-3EiGA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af2dSbHUn2VMafOkzLYihDNmD-XV1fG535sWaGSwyWCE5A&oe=69D9A490",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/634464858_1243215534443170_233257324716122074_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=MzgzMzU1MTA5OTk4NzQxNDgxNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=AaAFGJAo2m4Q7kNvwHRTRqy&_nc_oc=AdppV7dPSyqdYKQSONrVsj3RxhG1gpVyNAXZ-s4STEnUbjNDvVQ3RdchmV9ZOIn2Jnc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af1LJIm17rBmEl6HDGWO2cP_wj7N-liDLSkSVBwE7x_nrg&oe=69D99508",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/570495733_1516863093065587_3075897594903114668_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=107&ig_cache_key=Mzc0OTg2NTkyMDYwNjA2NTA0Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=2vKT7GG87wkQ7kNvwEvm_f-&_nc_oc=AdqNyLxXiCcorRoPwgoU77Y8jxCq2vnhuIn_5hwcKllIDoK5w28MO1iuu0ck7kJf5hA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af258zNiJup-PHUCn5YTUzjndbYzQy2v0zOprmE4YR2Jrg&oe=69D970B7",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/569571315_1526196221739978_166168199097962930_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=111&ig_cache_key=Mzc0OTg3MTMzMjU4MzY0MDk3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=pHKoKtAFSc8Q7kNvwGm3tK6&_nc_oc=AdqUS6IVghPfcZhwBeWrxM8mOsjqCSOt13RebjIlItIWSJSlcn_cwVPhgNmgMt6dgCo&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af22S8gwJzRODA7Wajz_h6EMvCrgf0Ts9A9TNEs_tJXxpA&oe=69D9A5A3",
  "https://instagram.fdac3-2.fna.fbcdn.net/v/t51.82787-15/543691983_17967437969943233_537261952450490506_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=MzcxODg2NDcwMDgzNTk4MDIyNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=9kKUF9DcVEgQ7kNvwG-GKnX&_nc_oc=AdpcBOlL23Frfd56uGQBLv84WHJM2HaHmQwQH1saXUO-8_ULbigWbYxwOY1kmlHJyKA&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-2.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af31IcTEPDI1iJ6bfudevnCJ9nZPbg-4zYFYBLDMdygEpw&oe=69D9756B",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/543691223_17967286265943233_29025949032858459_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzcxNzgwOTk3NTcxNzcwOTUyMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=s9JjSIzeVdYQ7kNvwFXQTMu&_nc_oc=Adp8H-4g0JI9G33y1-_hCTCDCB7gRjVNIU_jTlFSwA_6vAWY8lxcw_U3Mon2tIq85qk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af2WqLlq03o-ny-eira72_FwCltcFxaAsJ2UrFWFm3xP8g&oe=69D99B95",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.82787-15/544120259_17967437924943233_4933217007795491168_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzcxODg2NDM3NjA4NzgyODQ2NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=RFW323uPqokQ7kNvwHJA9D8&_nc_oc=AdoRgNcoGgkjjzioEiOujFYCkxzOYShNZnvVVbihkd4Nu4fZGZXyKGa7U6kz5PIjzGQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=NKC3MUcn-QDark7qEK1o8g&_nc_ss=7a32e&oh=00_Af0327ObeFeygwA1huR8OXVs5w0XjMMrmMp4EKPvwxS7qA&oe=69D9795A",
  "https://instagram.fdac3-1.fna.fbcdn.net/v/t51.71878-15/469657481_2273438033018037_6120175533445966811_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=107&ig_cache_key=MzUyMTE0NzY3NDk2OTk5Mjg2NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM4LnNkci5DMyJ9&_nc_ohc=KK5fmN_WcpgQ7kNvwFB3LqL&_nc_oc=AdrYEvGOnDuEWxAc0t5Hq7Y9l2U9b4S78QDn5VpifU-fXKk_1zCR366PDQhPt5voTW8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac3-1.fna&_nc_gid=cL5Ys0DaxG8uX8Rw9_qFaA&_nc_ss=7a32e&oh=00_Af1i83a9KdknInl7LsfDMEI56-ZMnVJ2mFLTMcQMwI-aZw&oe=69D990E3"
];

// --- Components ---

const Navbar = ({ lang }: { lang: 'es' | 'en' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-dark/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative z-50">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img 
            src="https://i.imgur.com/Jy8XzVL.png" 
            alt="Mamparas y Más Logo" 
            className="w-12 h-12 md:w-16 md:h-16 object-contain"
          />
          <div className="flex flex-col">
            <span className="text-lg md:text-2xl font-serif tracking-widest text-white group-hover:text-primary transition-colors">MAMPARASYMAS</span>
            <span className="text-[7px] md:text-[9px] font-sans tracking-[0.3em] text-primary/80 uppercase">{t.slogan}</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {t.nav.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-medium tracking-widest uppercase text-gray-400 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a href="#contacto" className="btn-luxury py-3 px-6">
            Contactar
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X strokeWidth={1} size={28} /> : <Menu strokeWidth={1} size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-dark/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center space-y-8 w-full px-6">
              {t.nav.map((link, idx) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-white font-serif text-4xl hover:text-primary transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a 
                href="#contacto" 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: t.nav.length * 0.1 }}
                onClick={() => setIsOpen(false)} 
                className="btn-luxury-solid mt-8 w-full max-w-xs"
              >
                {t.btnBook}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const WhatsAppButton = () => (
  <a 
    href="https://wa.me/18099973029" 
    target="_blank" 
    rel="noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform duration-500 flex items-center justify-center group"
    aria-label="WhatsApp"
  >
    <MessageCircle strokeWidth={1.5} className="w-6 h-6" />
  </a>
);

export default function App() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const t = TRANSLATIONS[lang];
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <div className="min-h-screen bg-dark text-white selection:bg-primary selection:text-white">
      <Navbar lang={lang} />
      <WhatsAppButton />

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0 bg-dark">
          <img 
            src="https://images.squarespace-cdn.com/content/v1/59a70bdbf7e0ab8b4a8748a8/1518740343119-RI33CCOI4SFUNXQAG36V/IMG_2191.JPG?format=1000w" 
            alt="Baño de Lujo" 
            className="w-full h-full object-cover opacity-70"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/20 to-dark" />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-start text-left mt-24 md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs">{t.heroSub}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="heading-display mb-8 text-left"
          >
            <span className="block text-outline opacity-50">{t.heroTitle1}</span>
            <span className="block text-white">{t.heroTitle2}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mb-12 text-left"
          >
            {t.heroDesc}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#precios" className="btn-luxury-solid">
              {t.btnCatalog}
            </a>
            <a href="#contacto" className="btn-luxury">
              {t.btnBook}
            </a>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-4">Descubrir</span>
          <div className="w-[1px] h-16 bg-white/20 overflow-hidden">
            <motion.div 
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-1/2 bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="border-y border-white/5 bg-surface relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {[
            { icon: ShieldCheck, title: t.benefits[0].title, desc: t.benefits[0].desc },
            { icon: Truck, title: t.benefits[1].title, desc: t.benefits[1].desc },
            { icon: CreditCard, title: t.benefits[2].title, desc: t.benefits[2].desc }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className={`flex flex-col items-center text-center ${idx !== 0 ? 'md:pl-12 pt-12 md:pt-0' : ''}`}
            >
              <item.icon strokeWidth={1} className="w-12 h-12 text-primary mb-6" />
              <h3 className="font-serif text-2xl mb-3">{item.title}</h3>
              <p className="text-gray-400 font-light text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Price Menu Section */}
      <section id="precios" className="section-padding bg-dark relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-light/30 skew-x-12 translate-x-1/4 -z-10 blur-3xl opacity-50" />
        
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs mb-4 block">{t.pricesTag}</span>
            <h2 className="heading-section">{t.pricesTitle}</h2>
            <p className="text-gray-400 font-light">{t.pricesDesc}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mamparas Fijas */}
            <div className="glass-panel p-8 md:p-12 relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/50" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/50" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/50" />

              <h3 className="font-serif text-3xl mb-10 text-white">{t.fixedTitle}</h3>
              
              <div className="space-y-6">
                {MAMPARAS_FIJAS.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex items-end group"
                  >
                    <div className="font-serif text-lg md:text-xl text-gray-300 group-hover:text-white transition-colors">{item.size}</div>
                    <div className="flex-grow border-b border-dotted border-white/20 mx-4 mb-2 group-hover:border-primary/50 transition-colors" />
                    <div className="font-sans font-light text-lg md:text-xl text-primary tracking-wider">
                      RD$ {item.price.toLocaleString()}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Puertas Corredizas */}
            <div className="glass-panel p-8 md:p-12 relative flex flex-col">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/50" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/50" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/50" />

              <h3 className="font-serif text-3xl mb-10 text-white">{t.slidingTitle}</h3>
              
              <div className="space-y-6 flex-grow">
                {PUERTAS_CORREDIZAS.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex items-end group"
                  >
                    <div className="font-serif text-lg md:text-xl text-gray-300 group-hover:text-white transition-colors">{item.size}</div>
                    <div className="flex-grow border-b border-dotted border-white/20 mx-4 mb-2 group-hover:border-primary/50 transition-colors" />
                    <div className="font-sans font-light text-lg md:text-xl text-primary tracking-wider">
                      RD$ {item.price.toLocaleString()}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <h4 className="text-primary font-sans tracking-widest uppercase text-xs mb-6">{t.specsTitle}</h4>
                <ul className="space-y-4">
                  {t.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <a href="https://wa.me/18099973029" className="btn-luxury-solid">
              {t.btnOrder}
            </a>
          </div>
        </div>
      </section>

      {/* Editorial Services Section */}
      <section id="servicios" className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs mb-4 block">{t.servicesTag}</span>
            <h2 className="heading-section">{t.servicesTitle}</h2>
          </motion.div>

          <div className="space-y-24 md:space-y-32">
            {t.services.map((service, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-24 items-center`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full md:w-1/2 aspect-[4/5] overflow-hidden relative"
                >
                  <img 
                    src={SERVICE_IMAGES[idx]} 
                    alt={service.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none" />
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="w-full md:w-1/2"
                >
                  <span className="text-primary font-serif text-6xl opacity-20 block mb-4">0{idx + 1}</span>
                  <h3 className="font-serif text-4xl md:text-5xl mb-6">{service.title}</h3>
                  <p className="text-gray-400 font-light text-lg leading-relaxed mb-10">
                    {service.description}
                  </p>
                  <a href="#contacto" className="inline-flex items-center text-xs tracking-widest uppercase text-white hover:text-primary transition-colors group">
                    {t.btnBook}
                    <ArrowRight strokeWidth={1} className="ml-4 group-hover:translate-x-2 transition-transform" />
                  </a>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Gallery Section */}
      <section id="galeria" className="section-padding bg-dark">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="heading-section">{t.galleryTitle}</h2>
          <p className="text-gray-400 font-light">{t.galleryDesc}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 auto-rows-[200px] md:auto-rows-[300px]">
          {GALLERY.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: (idx % 4) * 0.1 }}
              className={`relative overflow-hidden group ${idx === 0 || idx === 4 ? 'col-span-2 row-span-2' : ''} ${idx === 3 || idx === 7 ? 'col-span-2' : ''}`}
            >
              <img 
                src={img} 
                alt={`Proyecto ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <span className="font-serif text-xl text-white">MAMPARASYMAS</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-24 md:py-32 bg-surface border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ShieldCheck strokeWidth={1} className="w-16 h-16 text-primary mx-auto mb-8" />
          <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
            {t.aboutQuote}
          </h2>
          <p className="text-primary font-sans tracking-[0.3em] uppercase text-xs">MAMPARASYMAS - {t.slogan}</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="section-padding bg-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-dark to-dark -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs mb-4 block">{t.contactTag}</span>
            <h2 className="heading-section">{t.contactTitle}</h2>
            <p className="text-gray-400 font-light mb-16 text-lg">
              {t.contactDesc}
            </p>
            
            <div className="space-y-10">
              <a href="tel:8099973029" className="flex items-start space-x-6 group">
                <div className="p-4 border border-white/10 group-hover:border-primary/50 transition-colors">
                  <Phone strokeWidth={1} className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Línea Directa</p>
                  <p className="font-serif text-2xl group-hover:text-primary transition-colors">809-997-3029</p>
                </div>
              </a>
              
              <a href="https://wa.me/18099973029" className="flex items-start space-x-6 group">
                <div className="p-4 border border-white/10 group-hover:border-primary/50 transition-colors">
                  <MessageCircle strokeWidth={1} className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="font-serif text-2xl group-hover:text-primary transition-colors">Atención Inmediata</p>
                </div>
              </a>

              <div className="flex items-start space-x-6">
                <div className="p-4 border border-white/10">
                  <MapPin strokeWidth={1} className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Ubicación</p>
                  <p className="font-serif text-2xl">Santo Domingo, RD</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 md:p-12">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">{t.formName}</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:border-primary outline-none transition-colors font-light" placeholder="Ej. Carlos Rodríguez" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">{t.formPhone}</label>
                <input type="tel" className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:border-primary outline-none transition-colors font-light" placeholder="809-000-0000" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">{t.formService}</label>
                <select className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:border-primary outline-none transition-colors font-light appearance-none">
                  <option className="bg-dark text-white">Instalación de Mampara</option>
                  <option className="bg-dark text-white">Puerta Corrediza</option>
                  <option className="bg-dark text-white">Puerta Batiente</option>
                  <option className="bg-dark text-white">Asesoría / Remodelación</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">{t.formDetails}</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:border-primary outline-none transition-colors font-light resize-none" placeholder="Medidas aproximadas o consultas..."></textarea>
              </div>
              
              <button type="submit" className="btn-luxury-solid w-full">
                {t.formSubmit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <img src="https://i.imgur.com/Jy8XzVL.png" alt="Logo" className="w-12 h-12 object-contain mb-4 opacity-80" />
            <span className="font-serif text-2xl tracking-widest block mb-2">MAMPARASYMAS</span>
            <span className="text-[9px] font-sans tracking-[0.3em] text-gray-500 uppercase">{t.slogan}</span>
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram strokeWidth={1} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook strokeWidth={1} /></a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500 font-light tracking-wider">© {new Date().getFullYear()} MAMPARASYMAS.</p>
            <p className="text-[10px] text-gray-600 mt-2 uppercase tracking-widest">Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
