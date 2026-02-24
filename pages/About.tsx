
import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Award, Briefcase, GraduationCap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-bold tracking-wider uppercase">
              Autoridade no Setor
            </div>
            <h1 className="text-5xl font-bold leading-tight">Mais de 15 anos transformando <span className="text-blue-500">ISPs</span> de todo o Brasil.</h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Com passagens pelas maiores operadoras do país e consultoria para centenas de provedores regionais, minha missão é profissionalizar o setor de telecom através da governança sólida e técnica.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Award className="w-6 h-6 text-blue-500" />, text: "Especialista em Redes FTTH e Core IP" },
                { icon: <Briefcase className="w-6 h-6 text-blue-500" />, text: "Mentor de mais de 50 gestores de operação" },
                { icon: <GraduationCap className="w-6 h-6 text-blue-500" />, text: "Criador do Framework G.O.R.A" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-gray-300 font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl">
                <p className="text-3xl font-bold text-blue-500">15+</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">Anos de Experiência</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl">
                <p className="text-3xl font-bold text-blue-500">200+</p>
                <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">ISPs Atendidos</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0077B5] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0077B5]/90 transition-all"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all"
              >
                Agendar Reunião
              </Link>
            </div>
          </div>

          <div className="bg-gray-900/50 p-8 md:p-12 rounded-3xl border border-gray-800 shadow-2xl space-y-8 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Nossa Metodologia</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Combinamos rigor técnico de grandes operadoras com a agilidade necessária para o mercado de provedores regionais.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: "Governança Sólida", desc: "Processos que funcionam sem a dependência direta dos donos." },
                { title: "Auditoria Implacável", desc: "Identificação de falhas físicas e lógicas que drenam recursos." },
                { title: "Cultura de Dados", desc: "Dashboards que trazem clareza para a tomada de decisão estratégica." }
              ].map((val, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-1 h-12 bg-blue-600 group-hover:h-16 transition-all duration-300"></div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{val.title}</h4>
                    <p className="text-gray-400 text-sm">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-800">
              <p className="text-gray-400 text-sm mb-4">
                "Minha missão é elevar a maturidade operacional do setor de telecom no Brasil, garantindo que provedores regionais tenham a mesma eficiência de gigantes nacionais."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">L</div>
                <div>
                  <p className="text-white font-bold text-sm">Lienys Rocha de Carvalho</p>
                  <p className="text-gray-500 text-xs">Fundador & Consultor Sênior</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
