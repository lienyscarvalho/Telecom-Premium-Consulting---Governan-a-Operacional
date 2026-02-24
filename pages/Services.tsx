
import React, { useState } from 'react';
import { ArrowRight, Search, CheckCircle, Shield, Briefcase, BarChart } from 'lucide-react';

const servicesData = [
  {
    id: 1,
    category: "Auditoria",
    title: "Auditoria Técnica de Rede FTTH",
    description: "Análise profunda da qualidade da sua rede óptica, da central ao assinante.",
    details: ["Certificação de fusões e conectores", "Mapeamento de perdas e dbm", "Verificação de documentação de rede", "Identificação de gargalos físicos"],
    icon: <Shield className="w-6 h-6" />
  },
  {
    id: 2,
    category: "Implantação",
    title: "Implementação Framework G.O.R.A",
    description: "Consultoria hands-on para transformar sua gestão operacional do zero.",
    details: ["Definição de organograma técnico", "Padronização de POPs", "Treinamento de equipes de liderança", "Implantação de cultura de excelência"],
    icon: <Briefcase className="w-6 h-6" />
  },
  {
    id: 3,
    category: "Recorrente",
    title: "Acompanhamento Retainer Mensal",
    description: "Consultoria contínua para manter a saúde do seu ISP em alto nível.",
    details: ["Reuniões mensais de indicadores", "Auditoria recorrente de processos", "Suporte em tomada de decisão", "Acompanhamento de planos de ação"],
    icon: <CheckCircle className="w-6 h-6" />
  },
  {
    id: 4,
    category: "Analytics",
    title: "Dashboards de Inteligência Operacional",
    description: "Decisões baseadas em dados reais da sua operação, não em 'feeling'.",
    details: ["KPIs de churn técnico", "Monitoramento de produtividade", "Mapa de calor de reclamações", "Análise de ROI por região"],
    icon: <BarChart className="w-6 h-6" />
  },
  {
    id: 5,
    category: "Auditoria",
    title: "Auditoria de Core IP e BGP",
    description: "Segurança e performance na camada lógica do seu provedor.",
    details: ["Revisão de filtros BGP", "Otimização de rotas de trânsito", "Auditoria de configurações de Core", "Segurança contra ataques DDoS"],
    icon: <Shield className="w-6 h-6" />
  },
  {
    id: 6,
    category: "Implantação",
    title: "N2/N3 as a Service Setup",
    description: "Estruturação de suporte avançado para ISPs em crescimento.",
    details: ["Escalonamento de problemas", "Treinamento especializado N2", "Ferramentas de diagnóstico", "Fluxos de suporte integrado"],
    icon: <Briefcase className="w-6 h-6" />
  }
];

const Services: React.FC = () => {
  const [filter, setFilter] = useState('Todos');
  const categories = ['Todos', 'Auditoria', 'Implantação', 'Recorrente', 'Analytics'];

  const filteredServices = filter === 'Todos' 
    ? servicesData 
    : servicesData.filter(s => s.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-5xl font-bold">Nossas Soluções <span className="text-blue-500">Premium</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-xl">
            Atuamos em cada pilar da sua operação para garantir eficiência técnica e saúde financeira.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                filter === cat 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-gray-900 text-gray-400 border border-gray-800 hover:border-blue-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800 hover:border-blue-500/50 transition-all flex flex-col h-full group">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8 flex-grow">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>

              <button className="flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors group">
                Saiba mais <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        {/* Custom CTA */}
        <div className="mt-24 p-12 bg-blue-600 rounded-3xl text-center space-y-8">
          <h2 className="text-3xl font-bold">Não encontrou o que procurava?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Desenvolvemos projetos personalizados sob medida para os desafios específicos da sua rede e operação.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all">
            Falar com Consultor
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
