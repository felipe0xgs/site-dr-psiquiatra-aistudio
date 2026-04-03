/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  MedicalServices, 
  ArrowForward, 
  ClinicalNotes, 
  Diversity3, 
  VerifiedUser, 
  SentimentDissatisfied, 
  Psychology, 
  TrackChanges, 
  CheckCircle, 
  LocationOn, 
  Map, 
  Add, 
  Remove, 
  Call, 
  Mail, 
  Schedule, 
  Share,
  Menu,
  Close
} from './components/Icons';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Estrutura', href: '#estrutura' },
    { name: 'Dúvidas', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <MedicalServices className="text-primary text-3xl" />
          <span className="text-2xl font-serif italic text-primary">Dr. Andrey Rocca</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-semibold shadow-md hover:bg-primary-container transition-all active:opacity-80">
            Agendar
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <Close /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface shadow-xl py-6 px-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium text-on-surface-variant"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-primary text-on-primary w-full py-3 rounded-xl font-semibold mt-2">
              Agendar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[800px] flex items-center px-6 pt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:col-span-7 z-10"
        >
          <span className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-medium mb-6">
            Psiquiatria & Psicoterapia
          </span>
          <h1 className="text-5xl md:text-8xl leading-tight mb-8">
            Saúde mental é <span className="italic text-primary">liberdade</span>.
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl mb-10 leading-relaxed font-light">
            Atendimento humanizado focado em restaurar seu equilíbrio emocional através de ciência e empatia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl transition-all">
              Agendar uma Consulta
            </button>
            <button className="bg-surface-container-lowest border border-outline-variant/30 px-10 py-4 rounded-xl text-lg font-bold hover:bg-surface-container-low transition-all">
              Conhecer Método
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="md:col-span-5 relative"
        >
          <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://picsum.photos/seed/doctor/800/1000" 
              alt="Dr. Andrey Rocca" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Bio Overlap Element */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="absolute -bottom-10 -left-10 bg-surface-container-lowest p-8 rounded-2xl shadow-xl z-20 max-w-xs border border-outline-variant/10"
          >
            <p className="font-serif italic text-xl text-primary mb-2">"O cuidado começa pela escuta atenta e sem julgamentos."</p>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">CRM/PR 12345</p>
          </motion.div>
        </motion.div>
      </div>
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-full bg-primary-fixed/30 rounded-bl-[20rem] blur-3xl opacity-20"></div>
    </section>
  );
};

const WhyChoose = () => {
  const features = [
    {
      icon: <ClinicalNotes />,
      title: 'Diagnóstico Preciso',
      desc: 'Avaliação detalhada utilizando os critérios mais modernos da medicina baseada em evidências.'
    },
    {
      icon: <Diversity3 />,
      title: 'Tratamento Individual',
      desc: 'Protocolos personalizados que respeitam a sua história, seus valores e seu ritmo biológico.'
    },
    {
      icon: <VerifiedUser />,
      title: 'Ética e Sigilo',
      desc: 'Ambiente seguro e confidencialidade absoluta em todas as etapas do seu acompanhamento.'
    }
  ];

  return (
    <section className="py-32 bg-surface-container-low" id="sobre">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-6">Por que escolher o <span className="text-primary italic">Dr. Andrey Rocca?</span></h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Uma abordagem que une a excelência clínica acadêmica com a sensibilidade necessária para tratar as feridas invisíveis da alma.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-primary font-bold group">
            Ver Trajetória Completa
            <ArrowForward className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-10 rounded-2xl hover:translate-y-[-8px] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="text-4xl text-primary mb-6">{f.icon}</div>
              <h3 className="text-2xl mb-4 font-bold">{f.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Specialties = () => {
  return (
    <section className="py-32 px-6" id="especialidades">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4">Especialidades Atendidas</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">Áreas de expertise focadas no seu bem-estar integral.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          <div className="md:col-span-2 md:row-span-2 bg-primary-container text-on-primary-container p-10 rounded-3xl relative overflow-hidden flex flex-col justify-end group min-h-[400px]">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <img 
              src="https://picsum.photos/seed/meditation/800/800" 
              alt="Ansiedade" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <h3 className="text-3xl font-serif italic mb-4">Transtornos de Ansiedade</h3>
              <p className="text-on-primary-container/80 text-lg leading-relaxed mb-6">Tratamento especializado para fobia social, síndrome do pânico e ansiedade generalizada.</p>
              <button className="bg-on-primary-container text-primary-container px-6 py-2 rounded-xl font-bold self-start hover:bg-white transition-colors">Saiba mais</button>
            </div>
          </div>
          
          <div className="md:col-span-2 bg-surface-container p-8 rounded-3xl flex items-center justify-between group overflow-hidden">
            <div>
              <h3 className="text-2xl font-bold mb-2">Depressão</h3>
              <p className="text-on-surface-variant">Protocolos modernos para depressão maior e persistente.</p>
            </div>
            <div className="text-5xl text-primary/30 group-hover:text-primary transition-colors">
              <SentimentDissatisfied />
            </div>
          </div>

          <div className="bg-tertiary-container text-on-tertiary-container p-8 rounded-3xl flex flex-col justify-between min-h-[200px]">
            <div className="text-4xl"><Psychology /></div>
            <h3 className="text-xl font-bold">Burnout & Estresse Profissional</h3>
          </div>

          <div className="bg-surface-container-high p-8 rounded-3xl flex flex-col justify-between group min-h-[200px]">
            <h3 className="text-xl font-bold">TDAH em Adultos</h3>
            <div className="text-4xl self-end group-hover:scale-110 transition-transform">
              <TrackChanges />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TargetAudience = () => {
  return (
    <section className="py-32 bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <img 
            src="https://picsum.photos/seed/peace/800/600" 
            alt="Paz interior" 
            className="rounded-[3rem] shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight font-serif italic">Para quem busca mais do que apenas medicação.</h2>
          <ul className="space-y-6">
            {[
              'Pessoas que buscam um acolhimento empático e sem pressa.',
              'Quem deseja entender a causa de seus sintomas, não apenas silenciá-los.',
              'Pacientes que valorizam a integração entre psiquiatria e qualidade de vida.'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <CheckCircle className="text-on-primary-container mt-1" />
                <p className="text-lg">{item}</p>
              </li>
            ))}
          </ul>
          <button className="mt-10 bg-on-primary text-primary px-10 py-4 rounded-xl text-lg font-bold hover:bg-primary-fixed transition-all">
            Solicitar primeira consulta
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Structure = () => {
  return (
    <section className="py-32 px-6" id="estrutura">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Estrutura pensada em você</h2>
          <p className="text-on-surface-variant">Um ambiente acolhedor, discreto e de fácil acesso.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg">
              <img 
                src="https://picsum.photos/seed/clinic/800/450" 
                alt="Clínica" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-4">
                <LocationOn className="text-primary" />
                <h3 className="text-xl font-bold">Onde estamos</h3>
              </div>
              <p className="text-on-surface-variant mb-6 leading-relaxed">
                Av. Brigadeiro Faria Lima, 1234 - Conj. 56<br />
                Itaim Bibi, São Paulo - SP<br />
                CEP 01451-001
              </p>
              <a href="#" className="text-primary font-bold underline">Abrir no Google Maps</a>
            </div>
          </div>
          <div className="bg-surface-container-high rounded-3xl overflow-hidden min-h-[400px] relative">
            <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
              <div className="text-center p-8">
                <Map className="text-6xl text-slate-400 mb-4 mx-auto" />
                <p className="text-slate-500 font-medium">Mapa Interativo</p>
                <p className="text-slate-400 text-sm">Itaim Bibi, São Paulo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const faqs = [
    {
      q: 'Aceita convênios médicos?',
      a: 'Atualmente trabalhamos com o sistema de reembolso. Fornecemos toda a documentação necessária para que você possa solicitar o reembolso junto ao seu convênio.'
    },
    {
      q: 'Qual a duração da primeira consulta?',
      a: 'A primeira consulta dura em média 60 a 90 minutos. É um tempo dedicado a conhecer profundamente sua história, sintomas e objetivos terapêuticos.'
    },
    {
      q: 'É possível realizar atendimento online?',
      a: 'Sim, realizamos teleconsultas através de plataformas seguras e sigilosas, mantendo a mesma qualidade e acolhimento do atendimento presencial.'
    }
  ];

  return (
    <section className="py-32 bg-surface-container-low" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl mb-12 text-center">Dúvidas frequentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`rounded-2xl p-6 border transition-all cursor-pointer ${openIndex === i ? 'bg-surface-container border-primary/20' : 'bg-surface-container-lowest border-outline-variant/10'}`}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex justify-between items-center">
                <h3 className={`font-bold text-lg ${openIndex === i ? 'text-primary' : ''}`}>{faq.q}</h3>
                <div className="text-primary">
                  {openIndex === i ? <Remove /> : <Add />}
                </div>
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-on-surface-variant leading-relaxed mt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto bg-primary-container rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif italic text-on-primary-container mb-8">Pronto para começar sua jornada?</h2>
          <p className="text-on-primary-container/80 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
            Dê o primeiro passo em direção a uma vida com mais propósito e equilíbrio.
          </p>
          <button className="bg-on-primary-container text-primary-container px-12 py-5 rounded-2xl text-xl font-black shadow-2xl hover:scale-105 transition-transform">
            Agendar via WhatsApp
          </button>
        </div>
        {/* Artistic background decoration */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-tertiary/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 mt-20 bg-surface-container-high">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto text-left">
        <div className="col-span-1 md:col-span-1">
          <span className="text-xl font-serif text-primary block mb-4">Dr. Andrey Rocca</span>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Médico Psiquiatra focado no tratamento integral de transtornos do humor e ansiedade. Atendimento presencial e telemedicina.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-primary">Links Úteis</h4>
          <ul className="space-y-3">
            {['Especialidades', 'Sobre', 'Dúvidas', 'Privacidade', 'Contato'].map((link) => (
              <li key={link}>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-all text-sm">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-primary">Contato</h4>
          <ul className="space-y-3 text-sm text-on-surface-variant">
            <li className="flex items-center gap-2"><Call className="text-base" /> (11) 99999-9999</li>
            <li className="flex items-center gap-2"><Mail className="text-base" /> contato@drandreyrocca.com</li>
            <li className="flex items-center gap-2"><Schedule className="text-base" /> Seg - Sex: 08h às 19h</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-primary">Redes Sociais</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">
              <Share />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-outline-variant/20 text-center">
        <p className="text-on-surface-variant text-sm">© 2024 Dr. Andrey Rocca. Saúde mental é liberdade.</p>
        <p className="font-serif italic text-xs text-on-surface-variant/60 mt-2">Cuidando de mentes, transformando vidas.</p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyChoose />
        <Specialties />
        <TargetAudience />
        <Structure />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
