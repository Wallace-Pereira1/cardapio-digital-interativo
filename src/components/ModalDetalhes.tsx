import React from 'react';
import { Plus, Minus, X, Check } from 'lucide-react';
import type { Produto, ItemCarrinho } from '../types';

interface ModalDetalhesProps {
  produto: Produto;
  carrinho: ItemCarrinho[];
  onFechar: () => void;
  onAdicionar: (produto: Produto) => void;
  onRemover: (id: string) => void;
}

const ModalDetalhes: React.FC<ModalDetalhesProps> = ({
  produto,
  carrinho,
  onFechar,
  onAdicionar,
  onRemover,
}) => {
  // Encontra se o produto atual já está no carrinho para exibir a quantidade correta
  const itemNoCarrinho = carrinho.find((item) => item.id === produto.id);
  const qteModal = itemNoCarrinho?.quantidade || 0;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onFechar} // Fecha o modal se clicar na camada de fundo
    >
      <div
        className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-zinc-200/80 dark:border-zinc-800/80 flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()} // Evita fechar ao clicar dentro do corpo do modal
      >
        {/* Imagem de Capa */}
        <div className="w-full h-64 sm:h-72 bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative flex-shrink-0">
          <img src={produto.foto} alt={produto.nome} className="w-full h-full object-cover" />
          <button
            onClick={onFechar}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-4 left-4 bg-amber-500 text-white font-bold text-xs px-3 py-1.5 rounded-full uppercase tracking-wider">
            {produto.categoria}
          </span>
        </div>

        {/* Informações e Detalhes Inclusos */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 scrollbar-none">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
              {produto.nome}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {produto.descricao}
            </p>
          </div>

          {/* Renderização da lista de ingredientes/detalhes */}
          {produto.detalhesInclusos && produto.detalhesInclusos.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-zinc-800/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                O que está incluso:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {produto.detalhesInclusos.map((detalhe, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{detalhe}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Rodapé Fixo com Preço e Controlo de Quantidade */}
        <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Preço unitário</span>
            <span className="text-3xl font-black text-amber-500">R$ {produto.preco.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
            <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 p-1.5 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-xs w-full sm:w-auto justify-between">
              <button
                onClick={() => onRemover(produto.id)}
                disabled={qteModal === 0}
                className="p-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-800 dark:text-zinc-200 rounded-xl transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              
              <span className="font-black text-sm px-2 min-w-8 text-center">
                {qteModal === 0 ? '0' : `${qteModal} un`}
              </span>

              {/* FIX SOLVED: Agora passa o objeto "produto" completo, eliminando o crash! */}
              <button
                onClick={() => onAdicionar(produto)}
                className="p-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetalhes;