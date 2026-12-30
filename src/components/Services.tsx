export default function Services() {
  const services = [
    {
      icon: '🚫',
      title: 'Recurso de Multas',
      description: 'Anulo multas de Lei Seca, bafômetro, excesso de velocidade e outras infrações.',
    },
    {
      icon: '📄',
      title: 'Defesa de CNH',
      description: 'Recupero carteiras suspensas ou cassadas em processos administrativos e judiciais.',
    },
    {
      icon: '🔍',
      title: 'Consulta de Pontos',
      description: 'Verifico sua situação no DETRAN e oriento sobre como evitar perda da CNH.',
    },
    {
      icon: '🚗',
      title: 'Transferência e Financiamento',
      description: 'Auxílio em questões com veículos financiados, leasing e transferência de propriedade.',
    },
    {
      icon: '🛡️',
      title: 'Assistência em Acidentes',
      description: 'Orientação sobre direitos e indenizações em colisões e sinistros de trânsito.',
    },
    {
      icon: '📋',
      title: 'Documentação e Licenciamento',
      description: 'Auxílio em emplacamento, transferência, vistoria e regularização veicular.',
    },
  ];

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container">
        <h2 className="section-title">Como posso ajudar você?</h2>
        <p className="section-subtitle">
          Atuação exclusiva em Direito de Trânsito. Soluções claras, rápidas e 100% online.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, idx) => (
            <div key={idx} className="card">
              <div className="flex items-center justify-center mb-5">
                <span className="text-4xl">{service.icon}</span>
              </div>
              <h3 className="font-bold text-lg text-text mb-3">{service.title}</h3>
              <p className="text-text-light">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}