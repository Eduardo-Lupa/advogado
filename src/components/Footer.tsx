export default function Footer() {
  return (
    <footer className="bg-text/95">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <h3 className="font-bold mb-4 text-white">Gabriel Vidal</h3>
            <p className="space-y-1 text-text-light">
              Advogado Especialista em Direito de Trânsito<br />
              OAB/PE [número]<br />
              Recife, PE – Atendimento 100% Online<br />
              <a href="https://wa.me/5581999999999" className="text-secondary hover:text-white">
                Fale pelo WhatsApp
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-white">Links rápidos</h3>
            <ul className="space-y-1 text-text-light hover:text-white">
              <li><a href="#hero" className="hover:underline">Home</a></li>
              <li><a href="#services" className="hover:underline">Serviços</a></li>
              <li><a href="#how-it-works" className="hover:underline">Como Funciona</a></li>
              <li><a href="#about" className="hover:underline">Sobre Mim</a></li>
              <li><a href="#cta" className="hover:underline">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-white">Serviços</h3>
            <ul className="space-y-1 text-text-light hover:text-white">
              <li><a href="#" className="hover:underline">Recurso de Multas</a></li>
              <li><a href="#" className="hover:underline">Defesa de CNH</a></li>
              <li><a href="#" className="hover:underline">Consulta de Pontos</a></li>
              <li><a href="#" className="hover:underline">Veículos Financiados</a></li>
              <li><a href="#" className="hover:underline">Documentação Veicular</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-white">Redes sociais</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-text-light hover:text-white">
                LinkedIn
              </a>
              <a href="#" className="text-text-light hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-text/20 text-center text-sm text-text-light">
          © 2026 Gabriel Vidal Advocacia. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}