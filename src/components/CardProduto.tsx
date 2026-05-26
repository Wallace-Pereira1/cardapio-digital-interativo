import React from 'react';
import { Plus, Minus } from 'lucide-react';
import type { Produto } from '../types';

interface CardProdutoProps {
  produto: Produto;
  quantidade: number;
  onAdicionar: (produto: Produto) => void;
  onRemover: (id: string) => void;
  onSelecionar: (produto: Produto) => void;
}

const CardProduto: React.FC<CardProdutoProps> = ({
  produto,
  quantidade,
  onAdicionar,
  onRemover,
  onSelecionar,
}) => {
  return (
    <div
      onClick={() => onSelecionar(produto)}
      className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 hover:shadow-md transition-all duration-200 flex flex-col h-full w-full cursor-pointer group"
    >
      {/* Imagem do Card */}
      <div className="w-full h-48 bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative">
        <img 
          src={produto.foto} 
          alt={produto.nome} 
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200" 
        />
        {quantidade > 0 && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white font-black px-3 py-1 rounded-lg text-xs shadow-xs">
            {quantidade}x no carrinho
          </span>
        )}
      </div>

      {/* Conteúdo com Recuo de Bordas Confortável */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-6">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1 group-hover:text-amber-500 transition-colors">
            {produto.nome}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {produto.descricao}
          </p>
        </div>

        <div className="mt-auto">
          <div className="mb-4">
            <span className="text-2xl font-black text-amber-500">
              R$ {produto.preco.toFixed(2)}
            </span>
          </div>

          {/* Botões Robustos que barram a abertura indesejada do modal */}
          <div className="flex gap-3 w-full mt-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onRemover(produto.id)}
              disabled={quantidade === 0}
              className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-800 dark:text-zinc-200 font-extrabold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer"
            >
              <Minus className="w-4 h-4 flex-shrink-0" /> <span>Menos</span>
            </button>
            <button
              onClick={() => onAdicionar(produto)}
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4 flex-shrink-0" /> <span>Mais</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardProduto;