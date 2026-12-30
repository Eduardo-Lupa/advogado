export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Envie sua notificação',
      description: 'Foto da multa, notificação ou documento pelo WhatsApp.',
    },
    {
      number: '02',
      title: 'Receba análise gratuita',
      description: 'Analiso seu caso e digo se há chance de recurso ou defesa.',
    },
    {
      number: '03',
      title: 'Resolvemos juntos',
      description: 'Cuidamos de todo o processo até o resultado final.',
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container">
        <h2 className="section-title">Como funciona o atendimento?</h2>
        <p className="section-subtitle">
          Três passos simples para você resolver seu problema de trânsito sem sair de casa.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-border p-6">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-medium">
                  {step.number}
                </span>
              </div>
              <h3 className="font-bold text-lg text-text mb-2">{step.title}</h3>
              <p className="text-text-light">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}