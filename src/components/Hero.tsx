export default function Hero() {
  return (
    <section id="hero" className="relative bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-text mb-6">
            Advogado Especialista em Direito de Trânsito
          </h1>
          <p className="text-lg md:text-xl text-text-light mb-8 max-w-2xl mx-auto">
            Ajudo motoristas de todo o Brasil a recuperar a CNH, anular multas injustas e resolver problemas de trânsito <strong>100% online pelo WhatsApp</strong>, com atendimento personalizado e foco em resultados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/5581999999999" className="btn-primary flex items-center justify-center px-8 py-3">
              <span className="mr-2">💬</span> Fale pelo WhatsApp Agora
            </a>
            <a href="#como-funciona" className="btn-outline flex items-center justify-center px-8 py-3">
              <span className="mr-2">🔍</span> Veja como funciona
            </a>
          </div>
        </div>
      </div>

      {/* Onda decorativa suave */}
      <div className="absolute inset-x-0 bottom-0">
        <svg className="w-full h-12 text-border" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" fill-opacity="1" d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,176C672,160,768,160,864,176C960,192,1056,224,1152,224C1248,224,1344,192,1440,160L1440,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}