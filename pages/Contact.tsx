
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold">Vamos Conversar sobre seu <span className="text-blue-500">Próximo Nível</span>.</h1>
              <p className="text-gray-400 text-xl leading-relaxed">
                Preencha o formulário e um de nossos especialistas em governança entrará em contato para um diagnóstico preliminar gratuito de 15 minutos.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                  <Mail className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">E-mail Comercial</p>
                  <p className="text-white font-bold text-lg">contato@premiumtelecom.com.br</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                  <Phone className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">WhatsApp / Telefone</p>
                  <p className="text-white font-bold text-lg">+55 (11) 98765-4321</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                  <MapPin className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Sede Operacional</p>
                  <p className="text-white font-bold text-lg">São Paulo - SP, Brasil</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 p-8 md:p-12 rounded-3xl border border-gray-800 shadow-2xl backdrop-blur-sm relative overflow-hidden">
            {submitted ? (
              <div className="text-center py-20 space-y-6 animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">Mensagem Enviada!</h3>
                <p className="text-gray-400">Em até 24h um especialista entrará em contato. Enquanto isso, verifique seu e-mail para o Manual de Boas Práticas G.O.R.A.</p>
                <button onClick={() => setSubmitted(false)} className="text-blue-500 font-bold hover:underline">Enviar outra mensagem</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Nome Completo</label>
                    <input type="text" required className="w-full bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">E-mail Profissional</label>
                    <input type="email" required className="w-full bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="email@empresa.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">WhatsApp</label>
                    <input type="tel" required className="w-full bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="(00) 00000-0000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Nome da Empresa</label>
                    <input type="text" required className="w-full bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Nome do ISP" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Tamanho da Operação</label>
                  <select className="w-full bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none">
                    <option>Até 5.000 assinantes</option>
                    <option>5.000 a 20.000 assinantes</option>
                    <option>20.000 a 50.000 assinantes</option>
                    <option>Acima de 50.000 assinantes</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Como podemos ajudar?</label>
                  <textarea className="w-full h-32 bg-black/50 border border-gray-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Descreva brevemente seu desafio..."></textarea>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-xl flex items-center justify-center gap-2 group">
                  Solicitar Avaliação Gratuita <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
            
            <a 
              href="https://wa.me/5511987654321" 
              className="mt-8 flex items-center justify-center gap-2 text-green-500 font-bold hover:text-green-400 transition-colors"
            >
              <MessageSquare className="w-5 h-5" /> Falar agora pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
