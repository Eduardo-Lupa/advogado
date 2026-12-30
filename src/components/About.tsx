export default function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container">
        <div className="grid gap-12 sm:grid-cols-1 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-bold text-text mb-4">Sobre o Dr. Gabriel Vidal</h2>
            <p className="text-text-light mb-6">
              Advogado especialista em Direito de Trânsito com atuação focada em ajudar motoristas a recuperar seus direitos de forma rápida, segura e 100% online.
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-light mb-6">
              <li>Atuação exclusiva em Direito de Trânsito desde 2024</li>
              <li>OAB/PE [número] – inscrição válida e regular</li>
              <li>Atendimento personalizado do início ao fim</li>
              <li>100% online – resolva tudo pelo celular ou computador</li>
              <li>Já auxiliei dezenas de motoristas a recuperar a CNH e anular multas</li>
            </ul>
            <a href="https://wa.me/5581999999999" className="btn-primary flex items-center justify-center px-6 py-3">
              <span className="mr-2">💬</span> Fale comigo agora
            </a>
          </div>

          <div className="hidden lg:block">
            <div className="aspect-w-16 aspect-h-9 bg-border rounded-lg overflow-hidden">
              {/* Placeholder para foto – substitua por imagem real */}
              <div className="h-full w-full flex items-center justify-center bg-background/50 text-text-light">
                Foto profissional aqui
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}