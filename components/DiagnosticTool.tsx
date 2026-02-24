
import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { generateDiagnostic } from '../services/geminiService';
import { DiagnosticResult } from '../types';

const DiagnosticTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const diag = await generateDiagnostic(input);
      setResult(diag);
    } catch (error) {
      console.error("Erro ao gerar diagnóstico", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0E1B4D]/20 border border-blue-500/30 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-2xl">
      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Diagnóstico IA Estratégico</h3>
            <p className="text-gray-400 text-sm">
              Descreva os principais desafios operacionais ou técnicos (ex: altos níveis de retrabalho, perda de margem, falta de padronização FTTH).
            </p>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ex: Minha operação está com 30% de retrabalho em campo e não temos auditoria técnica..."
            className="w-full h-32 bg-black/50 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-600"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analisando Cenário...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Gerar Diagnóstico Preliminar</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-700">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <CheckCircle2 className="text-green-500 w-6 h-6" />
              Resultado da Análise G.O.R.A
            </h3>
            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${result.riskLevel === 'Crítico' ? 'bg-red-500/20 text-red-500' :
              result.riskLevel === 'Alto' ? 'bg-orange-500/20 text-orange-500' :
                'bg-blue-500/20 text-blue-500'
              }`}>
              Risco: {result.riskLevel}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/40 to-black p-6 rounded-2xl border border-blue-500/20 shadow-inner">
            <p className="text-white leading-relaxed font-medium">"{result.summary}"</p>
          </div>

          <div className="grid md:grid-cols-1 gap-4">
            <div className="space-y-4">
              <p className="font-bold text-blue-400 flex items-center gap-2">
                <ArrowRight className="w-4 h-4" /> Plano de Ação Imediato:
              </p>
              <div className="grid gap-3">
                {result.recommendations.map((rec, idx) => (
                  <div key={idx} className="bg-gray-900/50 p-4 rounded-xl border border-gray-800 flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{idx + 1}</div>
                    <p className="text-sm text-gray-300">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => setResult(null)}
              className="text-gray-500 hover:text-white text-sm transition-colors flex items-center gap-2"
            >
              ← Realizar novo diagnóstico
            </button>
            <Link
              to="/contato"
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
            >
              Falar com Consultor <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosticTool;
