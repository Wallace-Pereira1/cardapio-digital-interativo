import React from 'react';
import { Plus, Minus, X, Trash2, ShoppingBag } from 'lucide-react';
import type { ItemCarrinho } from '../types';

interface CarrinhoModalProps {
  carrinho: ItemCarrinho[];
  totalItens: number;
  valorTotal: number;
  onFechar: () => void;
  onAdicionar: (produto: any) => void;
  onRemover: (id: string) => void;
  onFinalizar: () => void;
}

const CarrinhoModal: React.FC<CarrinhoModalProps> = ({
  carrinho,
  totalItens,
  valorTotal,
  onFechar,
  onAdicionar,
  onRemover,
  onFinalizar,
}) => {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div 
        className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/80 dark:border-zinc-800/80 flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header do Modal */}
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 rounded-lg text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-50">Minha Sacola</h2>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{totalItens} itens selecionados</p>
            </div>
          </div>
          <button onClick={onFechar} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full transition-colors cursor-pointer">
            <X className="w-6 h-6 text-zinc-400" />
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-none">
          {carrinho.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-zinc-200 dark:text-zinc-800 mx-auto mb-4" />
              <p className="text-zinc-500 dark:text-zinc-400 font-medium">Sua sacola está vazia.</p>
              <button onClick={onFechar} className="mt-4 text-amber-500 font-black text-sm underline cursor-pointer">Voltar ao cardápio</button>
            </div>
          ) : (
            carrinho.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl border border-zinc-100 dark:border-zinc-800/60 group">
                <div className="flex-1 min-w-0 pr-4">
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 truncate">{item.nome}</h4>
                  <p className="text-amber-500 font-black text-sm">R$ {(item.preco * item.quantidade).toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm">
                  <button
                    onClick={() => onRemover(item.id)}
                    className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 rounded-lg transition-colors cursor-pointer"
                  >
                    {item.quantidade === 1 ? <Trash2 className="w-4 h-4 text-red-500" /> : <Minus className="w-4 h-4" />}
                  </button>
                  <span className="font-black text-sm min-w-[20px] text-center">{item.quantidade}</span>
                  <button
                    onClick={() => onAdicionar(item)}
                    className="p-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Rodapé e Resumo */}
        {carrinho.length > 0 && (
          <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 font-bold uppercase text-xs">Total do Pedido</span>
              <span className="text-3xl font-black text-amber-500">R$ {valorTotal.toFixed(2)}</span>
            </div>
            
            <button
              onClick={onFinalizar}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-extrabold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 text-lg cursor-pointer"
            >
              Pedir via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarrinhoModal;