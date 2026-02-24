import React from 'react';
import { BookOpen, CheckCircle, Clock, Star, Play, Award } from 'lucide-react';

const Certification: React.FC = () => {
  const modules = [
    { title: "Módulo 1: Fundamentos da Governança", topics: ["Compliance Técnico", "Indicadores de Margem", "Cultura de Processos"] },
    { title: "Módulo 2: Padronização Operacional", topics: ["Manuais de Campo", "Auditoria de Fusão", "Gestão de Ativos"] },
    { title: "Módulo 3: Mitigação de Riscos Técnicos", topics: ["Análise Preventiva", "SLA vs SLM", "Continuidade de Negócio"] },
    { title: "Módulo 4: Analytics Aplicado", topics: ["Power BI para Telecom", "Dashboards em Tempo Real", "Previsibilidade"] }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-20">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-bold tracking-wider uppercase">
            Educação Profissional
          </div>
          <h1 className="text-5xl font-bold">Certificação Especialista G.O.R.A</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-xl">
            A única certificação do mercado focada exclusivamente em governança e auditoria técnica para gestão de ISPs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 relative group cursor-pointer">
              <img src="https://picsum.photos/id/180/1200/675" alt="Preview Curso [IMAGEM_5]" className="w-full h-full object-cover opacity-60 transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-bold bg-blue-600 px-3 py-1 rounded inline-block mb-2">Vídeo de Apresentação</p>
                <h3 className="text-xl font-bold">Veja o que você vai aprender na Certificação</h3>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {modules.map((mod, i) => (
                <div key={i} className="bg-gray-900/40 p-8 rounded-2xl border border-gray-800">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mb-6">{i + 1}</div>
                  <h3 className="text-xl font-bold mb-4">{mod.title}</h3>
                  <ul className="space-y-3">
                    {mod.topics.map((topic, j) => (
                      <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                        <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#0E1B4D] p-8 rounded-3xl border border-blue-400/20 sticky top-32 space-y-8 shadow-2xl">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-300">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <h3 className="text-2xl font-bold">Investimento Premium</h3>
                <p className="text-blue-200">Garanta sua vaga na próxima turma.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-blue-100">
                  <Clock className="w-5 h-5" /> <span>40h de conteúdo exclusivo</span>
                </div>
                <div className="flex items-center gap-4 text-blue-100">
                  <BookOpen className="w-5 h-5" /> <span>Material didático incluso</span>
                </div>
                <div className="flex items-center gap-4 text-blue-100">
                  <Award className="w-5 h-5" /> <span>Certificado Reconhecido</span>
                </div>
              </div>

              <div className="pt-4 border-t border-blue-400/20">
                <p className="text-blue-300 text-sm mb-2">Valor promocional:</p>
                <p className="text-4xl font-bold text-white">12x R$ 197,90</p>
                <p className="text-blue-300 text-sm">ou R$ 1.997,00 à vista</p>
              </div>

              <a
                href="https://wa.me/5511987654321"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white text-[#0E1B4D] py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all text-center block"
              >
                Garantir Minha Vaga
              </a>
              <p className="text-blue-300 text-center text-xs">Vagas limitadas para a próxima turma: <span className="font-bold">Março/2026</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certification;