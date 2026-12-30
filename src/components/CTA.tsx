export default function CTA() {
  return (
    <section id="cta" className="section-padding bg-primary">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Não deixe o prazo passar!
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Multas têm prazo para recurso. Quanto antes você agir, maiores as chances de sucesso.
          </p>
          <a href="https://wa.me/5581999999999" className="btn-secondary flex items-center justify-center px-8 py-4">
            <span className="mr-2">💬</span> Envie sua notificação agora e receba análise gratuita
          </a>
        </div>
      </div>
    </section>
  );
}