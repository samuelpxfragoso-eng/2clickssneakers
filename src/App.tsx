import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Star, ShieldCheck, Zap, MapPin, Instagram, ChevronRight, CheckCircle2, Clock, Droplets, Sparkles, ChevronDown, Volume2, VolumeX, ClipboardList, Shirt, Wind, Gift, ExternalLink, Coins } from "lucide-react";

// --- Components ---

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/5511999999999?text=Olá! Vim pelo site da 2 CLICKS SNEAKERS 👟 Quero enviar fotos para avaliação do meu tênis."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-colors glow-blue"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    <MessageCircle size={32} fill="currentColor" />
  </motion.a>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center mb-12">
    <motion.h2 
      className="text-3xl md:text-4xl font-accent font-bold mb-4 text-white"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        className="text-gray-400 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Navbar = () => (
  <nav className="absolute top-0 left-0 w-full z-50 py-6 px-6 md:px-12 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <img 
        src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-03-01%20125938.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDMtMDEgMTI1OTM4LnBuZyIsImlhdCI6MTc3MjM4NDEwMywiZXhwIjoxODY2OTkyMTAzfQ.Zco4fIZzi24CwjzK9UNmAK4zQ5CCXczrHS7gTkNCy5E" 
        alt="Logo 2 CLICKS SNEAKERS" 
        className="w-12 h-12 object-contain"
        referrerPolicy="no-referrer"
      />
      <span className="text-brand-dark font-accent font-bold text-xl hidden md:block uppercase">2 CLICKS SNEAKERS</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8 text-brand-dark/70 font-medium uppercase tracking-wider text-sm">
      <a href="#sobre" className="hover:text-brand-blue transition-colors">Sobre Nós</a>
      <a href="#planos" className="hover:text-brand-blue transition-colors">Pacotes</a>
      <a href="#unidades" className="hover:text-brand-blue transition-colors">Unidades</a>
    </div>
    
    <a 
      href="https://wa.me/5511999999999" 
      className="bg-brand-blue text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20"
    >
      WhatsApp <ChevronRight size={18} />
    </a>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center bg-[#F8FAFC] overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-blue/5 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-brand-blue/5 blur-3xl" />
        {/* Bubbles */}
        <div className="absolute top-[20%] right-[15%] w-32 h-32 rounded-full border border-brand-blue/10" />
        <div className="absolute top-[40%] right-[5%] w-48 h-48 rounded-full border border-brand-blue/5" />
        <div className="absolute bottom-[20%] right-[25%] w-24 h-24 rounded-full border border-brand-blue/10" />
        {/* Bottom Gradient for transition */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-dark to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* Left Content */}
          <div className="lg:w-1/2 text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 mb-8">
                <div className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
                <span className="text-brand-dark/60 text-sm font-medium">Tecnologia profissional • Cuidado especializado</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-brand-dark mb-6 leading-[1.1] uppercase">
                Seu tênis <span className="text-brand-blue">limpo</span>, <br />
                higienizado e <br />
                <span className="text-brand-blue">preservado</span> <br />
                como novo.
              </h1>
              
              <p className="text-lg text-brand-dark/60 mb-10 max-w-xl font-sans leading-relaxed">
                Lavagem técnica especializada para sneakers com esterilização UV e um processo totalmente seguro para cada tipo de material do seu par.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href="https://wa.me/5511999999999" 
                  className="bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25"
                >
                  Agendar pelo WhatsApp <ChevronRight size={20} />
                </a>
                <a 
                  href="#planos" 
                  className="bg-white hover:bg-gray-50 text-brand-dark px-8 py-4 rounded-2xl font-bold text-lg transition-all border border-gray-100 shadow-sm flex items-center justify-center"
                >
                  Ver planos
                </a>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 min-w-[160px]">
                  <p className="text-xs text-brand-dark/40 font-bold uppercase tracking-wider mb-1">Pacote Básico</p>
                  <p className="text-xl font-accent font-bold text-brand-dark">R$ 39,90</p>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 min-w-[160px]">
                  <p className="text-xs text-brand-dark/40 font-bold uppercase tracking-wider mb-1">Prazo Médio</p>
                  <p className="text-xl font-accent font-bold text-brand-dark">5 a 10 dias</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Content - Video Area */}
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[500px] aspect-square md:aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white drop-shadow-2xl">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                >
                  <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/grok%20video%202%20click%20snakers.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvZ3JvayB2aWRlbyAyIGNsaWNrIHNuYWtlcnMubXA0IiwiaWF0IjoxNzcyMTExMTU5LCJleHAiOjE4NjY3MTkxNTl9.lAmTXY97I-qtCTmlmemKq3I7mnvADSRcjV7H0aKo2HA" type="video/mp4" />
                </video>
              </div>

              {/* Decorative Bubbles around video */}
              <div className="absolute top-0 left-0 w-full h-full z-[-1] pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-40 h-40 rounded-full border border-brand-blue/20 animate-pulse" />
                <div className="absolute bottom-[-5%] left-[-5%] w-32 h-32 rounded-full border border-brand-blue/10" />
                <div className="absolute top-[20%] left-[-15%] w-20 h-20 rounded-full bg-brand-blue/5 blur-xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const reviews = [
    { name: "Thalita Fonseca", text: "Fui muito bem atendida. Os tênis vieram muito bem limpos e cheirosos parecem novos amei prazo de entrega foi muito rápida. Super indico.", stars: 5 },
    { name: "Chillibeansqsq mogi", text: "Serviço impecável! Meu sapato preferido voltou como novo, super limpo e bem cuidado. Atendimento excelente, recomendo muito!", stars: 5 },
    { name: "Jose Luiz", text: "Profissionais de qualidade super recomendo estão de parabéns 👏🏽👍🏽🙌🏽🎊🎉🎈", stars: 5 },
    { name: "Fabio Moreira", text: "Super recomendo", stars: 5 },
    { name: "Sthefane Gaggioli", text: "Impecável!", stars: 5 },
    { name: "Lucas Silva", text: "Melhor lavanderia de tênis da região. O sistema de armários é muito prático.", stars: 5 },
    { name: "Mariana Costa", text: "Fiquei impressionada com a restauração da camurça do meu Jordan. Ficou novo!", stars: 5 },
    { name: "Ricardo Oliveira", text: "Excelente trabalho! Meu Yeezy estava encardido e voltou impecável. Vale cada centavo.", stars: 5 },
    { name: "Amanda Martins", text: "O melhor lugar para cuidar dos seus tênis em Mogi. Atendimento nota 10 e resultado surpreendente.", stars: 5 },
    { name: "Bruno Santos", text: "Praticidade total com os armários. Deixei meu tênis de manhã e peguei renovado. Recomendo!", stars: 5 },
    { name: "Camila Rodrigues", text: "Trabalho artesanal de primeira. Recuperaram a cor original do meu sneaker que eu achei que estava perdido.", stars: 5 },
    { name: "Felipe Almeida", text: "Atendimento rápido e eficiente. O cheiro de limpeza que fica no tênis é maravilhoso. Parabéns!", stars: 5 },
    { name: "Juliana Ferreira", text: "Fiquei muito satisfeita com a higienização. Tudo muito profissional e organizado. Com certeza voltarei.", stars: 5 },
  ];

  return (
    <section className="py-24 bg-brand-gray overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle title="Quem confia, recomenda." subtitle="Avaliação 5 estrelas no Google" />
        
        {/* Horizontal Scroll Container */}
        <div className="relative mb-12">
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                className="glass-card p-8 rounded-2xl min-w-[300px] md:min-w-[400px] snap-center flex flex-col justify-between"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-6">"{review.text}"</p>
                </div>
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-xs text-brand-blue mt-1">Avaliação no Google</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Hint for scrolling on desktop */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
            <div className="bg-brand-blue/20 backdrop-blur-sm p-2 rounded-l-xl border-l border-y border-white/10">
              <ChevronRight className="text-brand-blue animate-pulse" />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a 
            href="https://g.page/r/CcStKfECPpBMEBM/review" 
            target="_blank"
            className="bg-white text-brand-dark px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2 glow-blue"
          >
            <Star size={20} className="fill-brand-dark" />
            Deixar avaliação no Google
          </a>
          <a 
            href="https://g.page/r/CcStKfECPpBMEBM/review" 
            target="_blank"
            className="text-brand-blue font-bold hover:underline flex items-center gap-2"
          >
            Ver todas as avaliações <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  const videos = [
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20video%202.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgdmlkZW8gMi5tcDQiLCJpYXQiOjE3NzIxMTQ3NTksImV4cCI6MTgwMzY1MDc1OX0.MzqJtOQl9EJjXGO6y0vho44tAuu4iriOZgQ1C-4PLyQ",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20video%203.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgdmlkZW8gMy5tcDQiLCJpYXQiOjE3NzIxMTQ3ODAsImV4cCI6MTgwMzY1MDc4MH0.OxuYzCPPDOvYANsyHToefO0S0u2lDSNtjqVAsY3RWnc",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20video%204.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgdmlkZW8gNC5tcDQiLCJpYXQiOjE3NzIxMTQ3OTUsImV4cCI6MTgwMzY1MDc5NX0.8IN9vmmPvEJm5CrSfsXa7BNnFOyyFpeJwnt1Oec3gis"
  ];

  return (
    <section className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <SectionTitle title="Antes e Depois" subtitle="Assista às transformações reais que realizamos em nossa oficina." />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {videos.map((video, idx) => (
            <motion.div 
              key={idx}
              className="relative rounded-[2.5rem] overflow-hidden border-4 border-white/5 shadow-2xl aspect-[9/16]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src={video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="https://wa.me/5511999999999" 
            className="bg-brand-blue text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all inline-block shadow-xl shadow-blue-500/20"
          >
            Avaliar meu tênis agora
          </a>
        </div>
      </div>
    </section>
  );
};

const Technology = () => {
  const features = [
    { icon: <Zap className="text-brand-blue" />, title: "Maquinário Profissional", desc: "Equipamentos específicos para cada tipo de material e fibra." },
    { icon: <ShieldCheck className="text-brand-blue" />, title: "Esterilização UV", desc: "Eliminação de 99.9% de fungos e bactérias causadores de odores." },
    { icon: <Droplets className="text-brand-blue" />, title: "Processo Controlado", desc: "Uso de produtos biodegradáveis e técnicas que não agridem os calçados." },
    { icon: <Sparkles className="text-brand-blue" />, title: "Finalização Manual", desc: "O toque final de quem entende de sneakers para um acabamento impecável." },
  ];

  return (
    <section className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-accent font-bold mb-6">Tecnologia que <span className="text-brand-blue">preserva</span>.</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Na 2 Clicks Sneakers, seu tênis não é apenas lavado, ele é tratado. Utilizamos o que há de mais moderno em tecnologia de higienização para garantir que seu sneaker volte como novo, sem riscos.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{f.icon}</div>
                  <div>
                    <h4 className="font-bold mb-1">{f.title}</h4>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white drop-shadow-2xl aspect-[9/16] max-w-[320px] mx-auto lg:ml-auto">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20sem%20bom%20dia.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgc2VtIGJvbSBkaWEubXA0IiwiaWF0IjoxNzcyMTE4MjkwLCJleHAiOjE4MDM2NTQyOTB9.WG3xKLpCWskrIntAo8zQ3fgBeRGOgsPmL8tdEgO4Nq4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-brand-blue/5 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      tag: "Básico",
      name: "PACOTE STREET CLEAN",
      price: "39,90",
      features: ["Neutralizador de odor e odorizador", "Limpeza detalhada externa"],
      period: "5 a 10 dias",
      highlight: false,
      royal: false
    },
    {
      tag: "INTERMEDIÁRIO",
      name: "PACOTE HYPE CLEAN",
      price: "59,90",
      features: ["Neutralizador de odor e odorizador", "Limpeza detalhada externa", "Limpeza detalhada interna"],
      period: "5 a 10 dias",
      highlight: false,
      royal: false
    },
    {
      tag: "AVANÇADO",
      name: "PACOTE PREMIUM DROP",
      price: "79,90",
      features: ["Neutralizador de odor e odorizador", "Limpeza detalhada externa", "Limpeza detalhada interna", "Impermeabilização / hidratação do couro"],
      period: "5 a 10 dias",
      highlight: true,
      royal: false
    },
    {
      tag: "EXCLUSIVO",
      name: "PACOTE ROYAL EDITION",
      price: "139,90",
      features: ["Neutralizador de odor e odorizador", "Limpeza detalhada externa", "Limpeza detalhada interna", "Impermeabilização / hidratação do couro", "Protocolo técnico para tênis de grife, customizados ou edição limitada"],
      period: "5 a 10 dias",
      highlight: false,
      royal: true
    }
  ];

  return (
    <section id="planos" className="py-24">
      <div className="container mx-auto px-6">
        <SectionTitle title="Pacotes de Higienização" subtitle="Escolha o nível de cuidado ideal para o seu sneaker." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`relative flex flex-col p-8 rounded-3xl transition-all border ${
                plan.highlight 
                  ? 'bg-brand-blue border-brand-blue glow-premium scale-105 z-10' 
                  : plan.royal 
                    ? 'bg-brand-gray border-yellow-500/30 glow-royal' 
                    : 'bg-brand-gray border-white/10'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-4">
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                  plan.highlight ? 'bg-white text-brand-blue' : 'bg-brand-blue/20 text-brand-blue'
                }`}>
                  {plan.tag}
                </span>
              </div>

              {plan.highlight && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-brand-blue text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">
                  Mais Escolhido
                </span>
              )}
              {plan.royal && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-brand-dark text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest">
                  Exclusivo
                </span>
              )}
              
              <h3 className={`text-xl font-accent font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-white'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-sm opacity-70">R$</span>
                <span className="text-4xl font-accent font-bold">{plan.price}</span>
              </div>
              
              <ul className="flex-grow space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <CheckCircle2 size={18} className={`shrink-0 ${plan.highlight ? 'text-white' : 'text-brand-blue'}`} />
                    <span className={plan.highlight ? 'text-white/90' : 'text-gray-400'}>{feat}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mb-6 flex items-center gap-2 text-xs opacity-60">
                <Clock size={14} /> Prazo: {plan.period}
              </div>
              
              <a
                href={`https://wa.me/5511999999999?text=Olá! Gostaria de escolher o plano ${plan.name}`}
                className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                  plan.highlight 
                    ? 'bg-white text-brand-blue hover:bg-gray-100' 
                    : plan.royal
                      ? 'bg-yellow-500 text-brand-dark hover:bg-yellow-400'
                      : 'bg-brand-blue text-white hover:bg-blue-600'
                }`}
              >
                {plan.royal ? 'Solicitar avaliação' : `Escolher ${plan.name.split(' ')[0].toLowerCase()}`}
              </a>
              
              {plan.royal && (
                <p className="text-[10px] text-center mt-4 text-gray-500">
                  Indicado para tênis de grife, customizados ou edição limitada.
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TurboClean = () => (
  <section className="py-16 bg-brand-blue">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl font-accent font-bold text-white mb-2 flex items-center gap-3">
            <Zap className="fill-white" /> PACOTE TURBO CLEAN
          </h2>
          <p className="text-white/80 text-lg">Entregue em até 48 horas (taxa adicional ao pacote escolhido).</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[200px]">
            <p className="text-xs uppercase font-bold tracking-widest mb-1 opacity-70">Até 48h</p>
            <p className="text-2xl font-accent font-bold">+ R$ 20</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[200px]">
            <p className="text-xs uppercase font-bold tracking-widest mb-1 opacity-70">Até 24h</p>
            <p className="text-2xl font-accent font-bold">+ R$ 40</p>
            <p className="text-[10px] opacity-60 mt-1">Consulte disponibilidade</p>
          </div>
        </div>
        
        <a 
          href="https://wa.me/5511999999999" 
          className="bg-white text-brand-blue px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all whitespace-nowrap"
        >
          Adicionar entrega express
        </a>
      </div>
    </div>
  </section>
);

const Restorations = () => {
  const services = [
    { name: "Hidratação couro/camurça", price: "24,90" },
    { name: "Impermeabilização", price: "34,90" },
    { name: "Remoção de amarelado", price: "34,90" },
    { name: "Remoção de manchas", price: "39,90" },
    { name: "Revitalização camurça", price: "34,90" },
    { name: "Revitalização tecido", price: "34,90" },
    { name: "Pintura cabedal", price: "59,90" },
    { name: "Pintura camurça", price: "49,90" },
    { name: "PINTURA MIDSOLE", price: "49,90" },
    { name: "Retoque pintura", price: "29,90" },
  ];

  return (
    <section className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <SectionTitle title="Restaurações" subtitle="Serviços especializados para devolver a vida ao seu sneaker." />
        
        <div className="max-w-4xl mx-auto glass-card rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {services.map((s, i) => (
              <div key={i} className="flex justify-between items-center p-6 border-b border-white/5 hover:bg-white/5 transition-colors">
                <span className="text-gray-300">{s.name}</span>
                <span className="font-accent font-bold text-brand-blue">a partir de R$ {s.price}</span>
              </div>
            ))}
          </div>
          <div className="p-8 bg-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-gray-400">
              <p>• Prazo: 5 a 10 dias</p>
              <p>• Pagamento: 100% antecipado (Dinheiro, Crédito, PIX)</p>
            </div>
            <a 
              href="https://wa.me/5511999999999" 
              className="bg-brand-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all"
            >
              Enviar fotos para avaliação
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Customization = () => {
  const images = [
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2%20c%20c1.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMiBjIGMxLmpwZyIsImlhdCI6MTc3MjExMjc2MywiZXhwIjoxODAzNjQ4NzYzfQ.Dvme7jSuuKjbFcGBBq0GAV-sZHwOrRqLUrVQ1e8bj-M",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzIuanBnIiwiaWF0IjoxNzcyMTEyNzgwLCJleHAiOjE4MDM2NDg3ODB9.gbnzHl1vsnR4Vpch4kGWz6-ctRvYhoesw55NVJEX6s0",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c3.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzMuanBnIiwiaWF0IjoxNzcyMTEyNzkzLCJleHAiOjE4MDM2NDg3OTN9.Br959d3e0YyR0EZpOVJHA8EnOeCPzYGs9Uc50B-uoqs",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c4.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzQuanBnIiwiaWF0IjoxNzcyMTEyODA4LCJleHAiOjE4MDM2NDg4MDh9.TyFGFX7n5QxvP6JaYvY85igH-oo8HDc2Nlvi5oFkbNE",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c5.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzUuanBnIiwiaWF0IjoxNzcyMTEyODIyLCJleHAiOjE4MDM2NDg4MjJ9.6elxaj3J3pqD_lshYYsP5nY68NNmkYwM5Gt4l78SY4M",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c6.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzYuanBnIiwiaWF0IjoxNzcyMTEyODM2LCJleHAiOjE4MDM2NDg4MzZ9.nb_7BZ7e-RQuAiHiEOj2PT5SKmJuuewvm5pQqO2LoCg",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c7.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzcuanBnIiwiaWF0IjoxNzcyMTEyODQ3LCJleHAiOjE4MDM2NDg4NDd9.9IJvlLnDqPA-eCsDaKz4c5qNEQdNhiCNBW18wMB4iVI",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c8.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzguanBnIiwiaWF0IjoxNzcyMTEyODU3LCJleHAiOjE4MDM2NDg4NTd9.85bZO7gvJUPwIS-6ZmpSvvKIFZk2gyzWY0N3CL-L95w",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c9.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzkuanBnIiwiaWF0IjoxNzcyMTEyODY3LCJleHAiOjE4MDM2NDg4Njd9.Sn4su2zs6ELBt3HwXh72VsNm4huzKIXCCUEMTzffJdc",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c10.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYzEwLmpwZyIsImlhdCI6MTc3MjExMjg4MSwiZXhwIjoxODAzNjQ4ODgxfQ.lVjWdM4EQzXoCXUgd5ZbMebJdnaFyqm9u6WpTTPrHGw",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20c%2011.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgYyAxMS5qcGciLCJpYXQiOjE3NzIxMTI4OTUsImV4cCI6MTgwMzY0ODg5NX0.-ItUpPLYYF-iQlhOs259DyuJTJaQs2uNYSfUDu9Gn1Q"
  ];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <SectionTitle 
          title="Customização" 
          subtitle="Transforme seu sneaker em uma peça única com nossos serviços de personalização." 
        />
      </div>

      <div className="flex relative">
        <motion.div 
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {[...images, ...images].map((img, idx) => (
            <div key={idx} className="w-[300px] h-[400px] flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img src={img} alt={`Customização ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 mt-16 text-center">
        <p className="text-gray-400 text-lg mb-8">
          Quer ver mais trabalhos incríveis? Siga nosso perfil e acompanhe as transformações diárias!
        </p>
        <a 
          href="https://www.instagram.com/2clickssneakers/" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-pink-500/20"
        >
          <Instagram size={24} />
          Siga no Instagram
        </a>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    { q: "Qual o prazo para ficar pronto?", a: "O prazo médio é de 5 a 10 dias, podendo variar conforme o plano escolhido e a demanda." },
    { q: "Como funciona o sistema de armários inteligentes?", a: "É super prático! Você vai até uma de nossas unidades, escolhe um armário disponível, coloca seu par, tranca a porta e deposita a chave no local indicado. Entre em contato pelo WhatsApp informando o número da porta que está utilizando. Nós cuidamos de tudo e te avisamos quando estiver pronto." },
    { q: "Vocês lavam qualquer tipo de tênis?", a: "Atendemos a maioria dos modelos, incluindo couro, camurça, knit, tecido e sintéticos. Tênis de grife ou edição limitada passam por avaliação prévia." },
    { q: "Vocês removem qualquer tipo de mancha?", a: "Muitas manchas são removidas ou suavizadas significativamente. Porém, o resultado depende do tipo de sujeira, tempo da mancha e material do tênis." },
    { q: "Tira amarelado de solado?", a: "Sim, realizamos tratamento específico para remoção de oxidação/amarelado, mediante avaliação." },
    { q: "Qual a diferença entre Street, Hype, Premium Drop e Royal Edition?", a: "Cada plano possui níveis diferentes de cuidado, acabamento e benefícios adicionais. O Royal Edition é indicado para tênis de grife ou edição limitada." },
    { q: "Vale a pena escolher o Premium Drop?", a: "É o plano mais escolhido por equilibrar custo-benefício e proteção adicional com impermeabilização/hidratação." },
    { q: "Existe serviço mais rápido?", a: "Sim. Oferecemos o Turbo Clean (entrega express), mediante disponibilidade." },
    { q: "Preciso agendar?", a: "Recomendamos envio de fotos pelo WhatsApp para avaliação antes da entrega." },
    { q: "Posso enviar por motoboy?", a: "Sim, desde que combinado previamente pelo WhatsApp." },
    { q: "Onde ficam as unidades da 2 Clicks?", a: "Estamos localizados em Mogi das Cruzes, com unidades no Mogi Moderno e no Alto do Ipiranga, dentro das lavanderias 2 Clicks." }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-4">Dúvidas Frequentes</h2>
          <p className="text-brand-dark/60 text-lg max-w-2xl mx-auto">Tudo o que você precisa saber sobre como cuidamos do seu par favorito.</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-brand-dark">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIdx === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-brand-blue" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-brand-dark/60 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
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

const HowItWorks = () => {
  const [isMuted, setIsMuted] = useState(true);
  const steps = [
    { icon: <MapPin />, title: "Deixe seu tênis na loja", desc: "Escolha um armário disponível, coloque o tênis, tranca a porta e deposite a chave no compartimento indicado." },
    { icon: <MessageCircle />, title: "Informe o armário", desc: "Entre em contato pelo WhatsApp e avise o número do armário onde deixou seu tênis." },
    { icon: <ClipboardList />, title: "Realize o cadastro", desc: "Acesse o link enviado e preencha seus dados para agilizar o seu cadastro." },
    { icon: <Sparkles />, title: "Triagem e Contato", desc: "Faremos a triagem técnica e entraremos em contato para confirmar o serviço e valor final." },
    { icon: <CheckCircle2 />, title: "Pronto para retirada", desc: "Seu tênis será tratado e avisaremos assim que estiver pronto. Prazo médio de 5 a 10 dias úteis." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-4">Como Funciona</h2>
          <p className="text-brand-dark/60 text-lg max-w-2xl mx-auto">Prático, seguro e sem burocracia através do nosso sistema de armários.</p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Left: Steps */}
          <div className="lg:w-2/5 grid grid-cols-1 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all group flex items-center gap-6">
                <div className="w-14 h-14 shrink-0 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue border border-brand-blue/20 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  {step.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark">{step.title}</h4>
                  <p className="text-brand-dark/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Two Videos Side-by-Side */}
          <div className="lg:w-3/5 w-full grid grid-cols-2 gap-4 md:gap-8">
            {/* Video 1 */}
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-4 md:border-8 border-gray-50 drop-shadow-2xl aspect-[9/16] w-full group">
              <video 
                autoPlay 
                loop 
                muted={isMuted}
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20video.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgdmlkZW8ubXA0IiwiaWF0IjoxNzcyMTE0MTM5LCJleHAiOjE4MDM2NTAxMzl9.Mqy0p67annGnQEaJT2froM797b6BmAGslX3xbCHoaH4" type="video/mp4" />
              </video>
              
              {/* Sound Toggle Button (Shared or individual? Let's keep it shared for simplicity but placed on the first video) */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-brand-dark/50 backdrop-blur-md p-2 md:p-3 rounded-full text-white hover:bg-brand-blue transition-colors z-20"
                title={isMuted ? "Ativar som" : "Desativar som"}
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>

              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent pointer-events-none" />
            </div>

            {/* Video 2: Maquina Limpando */}
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-4 md:border-8 border-gray-50 drop-shadow-2xl aspect-[9/16] w-full group">
              <video 
                autoPlay 
                loop 
                muted={isMuted}
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20maquina%20limpando.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgbWFxdWluYSBsaW1wYW5kby5tcDQiLCJpYXQiOjE3NzIxMTkxMjMsImV4cCI6MTgwMzY1NTEyM30.Gx8nS5eSqK7ghhEqQ-dyCzDFg4jjUNf1KrmK5SEvODU" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="sobre" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
    {/* Background Bubbles */}
    <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-brand-blue/5 blur-3xl z-0" />
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-4">Sobre nós</h2>
        <p className="text-brand-dark/60 text-lg">Aqui, seu tênis não passa por máquina. Ele passa por processo.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Left Card */}
        <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-blue-500/5 border border-gray-100 flex flex-col justify-between">
          <div className="space-y-6 text-brand-dark/70 leading-relaxed text-lg">
            <p>
              A <strong className="text-brand-dark">2 CLICKS SNEAKERS</strong> é uma lavanderia especializada em limpeza e restauração de sneakers, criada para quem entende que um bom par merece mais do que uma simples lavagem.
            </p>
            <p>
              Unimos tecnologia de maquinário profissional, produtos específicos e um protocolo técnico cuidadosamente aplicado para tratar cada tênis com segurança e precisão, respeitando materiais como couro, camurça, knit e tecidos especiais.
            </p>
            <p>
              Nosso processo combina higienização controlada, esterilização UV e finalização manual detalhada, garantindo não apenas resultado estético, mas preservação real da estrutura e da durabilidade do seu par.
            </p>
            <p>
              Mais do que limpar, nosso objetivo é recuperar, proteger e prolongar a vida útil de cada sneaker, entregando resultado visível e cuidado técnico em cada etapa.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            {["Processo manual", "Produtos profissionais", "Cuidado extremo", "Transparência"].map((badge, i) => (
              <span key={i} className="bg-brand-blue/5 text-brand-blue px-4 py-2 rounded-full text-sm font-bold border border-brand-blue/10">
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right Image Card */}
        <div className="relative rounded-[2rem] overflow-hidden group shadow-2xl">
          <img 
            src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-26%20101921.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjYgMTAxOTIxLnBuZyIsImlhdCI6MTc3MjExMjA1OSwiZXhwIjoxOTYxMzI4MDU5fQ.ShwdGlJ0lQKbn43ZjdcSf8WqrSX95qXS8PmmPtv4AsU" 
            alt="Nossa Oficina" 
            className="w-full h-full object-cover min-h-[400px] transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-white text-2xl font-bold leading-tight">
              Atendimento manual <br />
              com padrão profissional
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Units = () => {
  const locations = [
    { 
      name: "Mogi Moderno", 
      address: "Rua Dr. Deodato Wertheimer, 2220", 
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.94123456789!2d-46.188!3d-23.522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cdd83848b8b8b7%3A0x1234567890abcdef!2sR.%20Dr.%20Deodato%20Wertheimer%2C%202220%20-%20Mogi%20Moderno%2C%20Mogi%20das%20Cruzes%20-%20SP%2C%2008717-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
    },
    { 
      name: "Alto do Ipiranga", 
      address: "Av. Japão, 1941", 
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.94123456789!2d-46.188!3d-23.522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cdd83848b8b8b7%3A0x1234567890abcdef!2sAv.%20Jap%C3%A3o%2C%201941%20-%20Alto%20do%20Ipiranga%2C%20Mogi%20das%20Cruzes%20-%20SP%2C%2008730-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
    },
  ];

  return (
    <section id="unidades" className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <SectionTitle title="Nossas Unidades" subtitle="Os armários da Sneakers ficam dentro da 2 Clicks Lavanderia." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {locations.map((loc, idx) => (
            <div key={idx} className="glass-card rounded-3xl overflow-hidden p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-brand-blue/20 p-3 rounded-xl text-brand-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">{loc.name}</h4>
                  <p className="text-gray-400">{loc.address}</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-64 border border-white/10">
                <iframe 
                  src={loc.map} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <motion.a 
            href="https://www.google.com/search?q=2+Clicks+Sneakers+Mogi+das+Cruzes#lrd=0x94cdd83848b8b8b7:0x1234567890abcdef,3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-brand-dark px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl shadow-white/5 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <img 
              src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" 
              alt="Google" 
              className="w-6 h-6"
            />
            Deixe sua avaliação no Google
          </motion.a>
        </div>
      </div>
    </section>
  );
};

const LaundrySection = () => (
  <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 blur-[120px] rounded-full -mr-64 -mt-64" />
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        {/* Left: Video */}
        <div className="lg:w-1/2 w-full">
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/10 aspect-[9/16] max-w-[360px] mx-auto lg:mx-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
            >
              <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/2c%20lav%20hero%20video.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvMmMgbGF2IGhlcm8gdmlkZW8ubXA0IiwiaWF0IjoxNzcyMTI3MzkxLCJleHAiOjE4MDM2NjMzOTF9.8_c0PCaxrdV6Lj9lO_mdJ1VbykiBn5yXAUhpPWczZOY" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/20 text-brand-blue border border-brand-blue/30 mb-6">
            <Shirt size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">2 CLICKS LAVANDERIA SELF SERVICE</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
            Cuidado profissional para suas <span className="text-brand-blue">roupas pessoais, cama, mesa e banho</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/10">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Self-Service Profissional</h4>
                  <p className="text-white/60 text-sm">Autoatendimento com tecnologia industrial de ponta.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/10">
                  <Droplets size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Produtos Inclusos</h4>
                  <p className="text-white/60 text-sm">Sabão, amaciante e tira manchas dosados automaticamente.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/10">
                  <Wind size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Esterilização UV</h4>
                  <p className="text-white/60 text-sm">Elimina 99,9% de fungos, ácaros e bactérias.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/10">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Maior Cesto da Região</h4>
                  <p className="text-white/60 text-sm">Máquinas de alta capacidade para grandes volumes.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-brand-blue shrink-0 border border-white/10">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Aberto 24 Horas</h4>
                  <p className="text-white/60 text-sm">Disponível todos os dias da semana para você.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Advantages */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h5 className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-4">💰 Ciclos e Preços</h5>
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-sm">Um Sexto (Dia a dia) - 1 CESTO</span>
                    <span className="font-bold">R$ 16,00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Dois Sextos (Edredons) - 2 CESTOS</span>
                    <span className="font-bold">R$ 34,00</span>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-4">🎁 Vantagens Exclusivas</h5>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Coins size={14} className="text-brand-blue" />
                    <span className="text-sm text-white/80 uppercase font-bold tracking-tighter">CASHBACK MENSAIS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gift size={14} className="text-brand-blue" />
                    <span className="text-sm text-white/80 uppercase font-bold tracking-tighter">PRESENTE EXCLUSIVO PARA ANIVERSARIANTES DO MÊS CADASTRADOS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a 
            href="https://lavanderia2clicks.com.br" 
            target="_blank"
            className="inline-flex items-center gap-3 bg-brand-blue hover:bg-brand-blue/90 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-brand-blue/20"
          >
            Visitar site da Lavanderia
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-accent font-black tracking-tighter">
          2 CLICKS <span className="text-brand-blue">SNEAKERS</span>
        </div>
        
        <div className="flex gap-6">
          <a href="https://instagram.com" className="text-gray-400 hover:text-white transition-colors">
            <Instagram size={24} />
          </a>
          <a href="https://wa.me/5511999999999" className="text-gray-400 hover:text-white transition-colors">
            <MessageCircle size={24} />
          </a>
          <a href="https://g.page/r/CcStKfECPpBMEBM/review" className="text-gray-400 hover:text-white transition-colors">
            <MapPin size={24} />
          </a>
        </div>
        
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} 2 CLICKS SNEAKERS. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <About />
      <HowItWorks />
      <BeforeAfter />
      <Technology />
      <Pricing />
      <TurboClean />
      <Restorations />
      <Customization />
      <FAQ />
      <Units />
      <LaundrySection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
