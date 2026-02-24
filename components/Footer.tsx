
import React from 'react';
import { ShieldCheck, Linkedin, Instagram, Mail, Phone, MapPin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <ShieldCheck className="w-8 h-8 text-blue-500" />
              <span className="text-xl font-bold tracking-tight text-white">PREMIUM <span className="text-blue-500">TELECOM</span></span>
            </Link>
            <p className="text-gray-500 max-w-sm">
              Especialistas em transformar operações telecom através de governança sólida, redução de riscos e auditoria técnica de precisão.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
            <nav>
              <ul className="space-y-2">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Sobre', path: '/sobre' },
                  { name: 'Serviços', path: '/servicos' },
                  { name: 'Certificação', path: '/certificacao' },
                  { name: 'Contato', path: '/contato' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 hover:text-blue-500 transition-colors text-sm">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Navegação</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
              <li><Link to="/sobre" className="hover:text-blue-500">Sobre</Link></li>
              <li><Link to="/servicos" className="hover:text-blue-500">Serviços</Link></li>
              <li><Link to="/certificacao" className="hover:text-blue-500">Certificação</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Suporte & Contato</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link to="/contato" className="hover:text-blue-500">Falar com Consultor</Link></li>
              <li><Link to="/contato" className="hover:text-blue-500">Diagnóstico Gratuito</Link></li>
              <li><a href="#" className="hover:text-blue-500">Área do Aluno</a></li>
              <li><a href="#" className="hover:text-blue-500">Políticas de Privacidade</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 text-center text-gray-600 text-xs">
          <p>© {new Date().getFullYear()} Premium Telecom Consulting. Todos os direitos reservados. Framework G.O.R.A registrado.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
