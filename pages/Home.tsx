
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, ShieldCheck, Activity, Users, Settings, Database } from 'lucide-react';
import DiagnosticTool from '../components/DiagnosticTool';
import ServiceModal from '../components/ServiceModal';

const Home: React.FC = () => {
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const services = [
    {
      title: "Diagnóstico Estratégico",
      desc: "Mapeamento completo de gaps operacionais.",
      img: "https://picsum.photos/id/1/400/500",
      description: "Análise profunda da saúde operacional e financeira do seu provedor. Identificamos gargalos invisíveis que drenam sua margem de lucro e impedem o crescimento sustentável.",
      details: [
        "Auditoria de Rede FTTH (Infraestrutura Física)",
        "Análise de Core IP e BGP (Infraestrutura Lógica)",
        "Revisão de Processos de Atendimento e Suporte",
        "Avaliação de Custos Operacionais (OPEX) e CAPEX"
      ],
      benefits: [
        "Visão clara e objetiva dos pontos críticos da operação",
        "Plano de ação imediato para correção de falhas",
        "Redução de desperdícios e otimização de recursos",
        "Aumento da eficiência técnica e operacional"
      ]
    },
    {
      title: "Implementação G.O.R.A",
      desc: "Consultoria hands-on para aplicar o framework.",
      img: "https://picsum.photos/id/2/400/500",
      description: "Aplicação prática do nosso framework exclusivo (Governança, Operação, Risco, Analytics) para transformar sua gestão e preparar seu ISP para o próximo nível.",
      details: [
        "Estruturação do Organograma e Definição de Papéis",
        "Definição e Monitoramento de KPIs por setor",
        "Padronização de Procedimentos Operacionais (POP)",
        "Implantação de Cultura de Dados e Dashboards de Gestão"
      ],
      benefits: [
        "Gestão profissionalizada e independente dos sócios",
        "Tomada de decisão ágil e baseada em dados reais",
        "Equipes autogerenciáveis e alinhadas com a estratégia",
        "Escalabilidade sustentável para crescimento acelerado"
      ]
    },
    {
      title: "Acompanhamento Retainer",
      desc: "Auditoria técnica recorrente e monitoramento.",
      img: "https://picsum.photos/id/3/400/500",
      description: "Consultoria contínua para garantir que as melhorias implementadas sejam mantidas e evoluídas ao longo do tempo, atuando como um braço estratégico da sua diretoria.",
      details: [
        "Reuniões mensais de alinhamento com a diretoria",
        "Auditoria recorrente de qualidade de rede e processos",
        "Acompanhamento de metas e planos de ação",
        "Suporte consultivo para tomada de decisões estratégicas"
      ],
      benefits: [
        "Garantia de melhoria contínua e não regressão",
        "Prevenção proativa de novos gargalos operacionais",
        "Apoio especializado constante para desafios complexos",
        "Foco total da diretoria no core business e expansão"
      ]
    },
    {
      title: "Certificação Digital",
      desc: "Capacitação para gestores e técnicos.",
      img: "https://picsum.photos/id/4/400/500",
      description: "Treinamento e capacitação técnica de alto nível para suas equipes, garantindo que todos falem a mesma língua e sigam os padrões de excelência do mercado.",
      details: [
        "Treinamento Técnico para Equipes de Campo (Instalação/Reparo)",
        "Capacitação de Atendentes (N1/N2) em diagnóstico assertivo",
        "Formação de Líderes Operacionais e Gestores",
        "Workshops de Boas Práticas e Segurança do Trabalho"
      ],
      benefits: [
        "Equipe técnica mais qualificada e produtiva",
        "Redução drástica de retrabalho e visitas improdutivas",
        "Melhoria significativa na experiência e satisfação do cliente",
        "Maior retenção de talentos e engajamento do time"
      ]
    }
  ];

  const handleOpenModal = (service: any) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="pt-20">
      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
      />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/id/192/1600/900"
            alt="Telecom Network [IMAGEM_1]"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <span className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-bold tracking-wider uppercase">
                Autoridade em Governança Telecom
              </span>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
                Reduza Riscos, Recupere Margem e <span className="text-blue-500">Transforme</span> sua Operação.
              </h1>
              <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
                Consultoria premium em governança operacional e auditoria técnica especializada para provedores de internet. Framework G.O.R.A exclusivo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contato" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105">
                  Solicitar Diagnóstico <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/servicos" className="bg-transparent border border-gray-700 hover:border-gray-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all text-center">
                  Conhecer Metodologia
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="bg-gray-900/80 p-4 rounded-3xl border border-gray-800 shadow-2xl backdrop-blur-md">
                <img
                  src="https://picsum.photos/id/48/800/600"
                  alt="Dashboard [IMAGEM_2]"
                  className="rounded-2xl shadow-lg border border-gray-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-blue-600 p-6 rounded-2xl shadow-2xl flex items-center gap-4">
                <BarChart3 className="w-10 h-10 text-white" />
                <div>
                  <p className="text-white font-bold text-2xl">+25%</p>
                  <p className="text-blue-100 text-xs">Aumento em Margem Ebitda</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Vazamentos Silenciosos Estão <span className="text-red-500">Drenando</span> seu Lucro</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Muitos provedores focam apenas em vendas, ignorando o caos operacional que destrói o ROI a longo prazo.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Retrabalho Excessivo", desc: "Equipes de campo sem padronização geram visitas improdutivas e desperdício de materiais.", icon: <Settings className="text-red-500" /> },
              { title: "Falta de Governança", desc: "Ausência de processos claros impede a escala sustentável da operação.", icon: <Users className="text-red-500" /> },
              { title: "Escuridão Analítica", desc: "Decisões baseadas em 'feeling' sem indicadores técnicos de qualidade de rede.", icon: <Database className="text-red-500" /> }
            ].map((item, i) => (
              <div key={i} className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800 hover:border-red-500/50 transition-all">
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section: Framework G.O.R.A */}
      <section className="py-24 bg-[#0E1B4D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://picsum.photos/id/160/800/800"
                alt="Processo GORA [IMAGEM_3]"
                className="rounded-3xl shadow-2xl border border-blue-500/20"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-4xl font-bold leading-tight">Framework <span className="text-blue-500">G.O.R.A</span>: O Padrão Ouro da Consultoria</h2>
              <p className="text-gray-400 text-lg">Nossa metodologia proprietária atua em quatro pilares fundamentais para garantir a saúde e escalabilidade do seu ISP.</p>

              <div className="space-y-6">
                {[
                  { label: "G", title: "Governança", text: "Estruturação de processos e papéis claros." },
                  { label: "O", title: "Operação", text: "Padronização técnica FTTH e excelência em campo." },
                  { label: "R", title: "Risco", text: "Auditoria contínua para mitigação de falhas." },
                  { label: "A", title: "Analytics", text: "Dashboards de indicadores técnicos em tempo real." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-xl">{item.label}</div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Section */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl font-bold">Teste sua Operação Agora</h2>
            <p className="text-gray-400">Utilize nossa IA treinada com o framework G.O.R.A para receber um diagnóstico preliminar instantâneo.</p>
          </div>
          <DiagnosticTool />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">Nossos Serviços <span className="text-blue-500">Premium</span></h2>
              <p className="text-gray-400 max-w-lg">Soluções modulares para cada fase do seu negócio telecom.</p>
            </div>
            <Link to="/servicos" className="hidden md:flex text-blue-400 font-bold items-center gap-2 hover:text-blue-300 transition-colors">
              Ver todos os serviços <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer" onClick={() => handleOpenModal(service)}>
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 group-hover:scale-110 duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity">{service.desc}</p>
                  <button className="text-blue-500 font-bold text-sm flex items-center gap-2">Saiba Mais <ArrowRight className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-3xl p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">Pronto para elevar o patamar da sua operação?</h2>
              <p className="text-blue-100 text-xl max-w-2xl mx-auto">Agende agora uma reunião de diagnóstico e descubra onde sua operação está perdendo dinheiro.</p>
              <Link to="/contato" className="bg-white text-[#0E1B4D] px-10 py-5 rounded-xl font-bold text-xl hover:bg-blue-50 transition-all shadow-2xl transform hover:-translate-y-1 inline-block">
                Agendar Consultoria Gratuita
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
