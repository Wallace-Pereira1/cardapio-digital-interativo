import React from 'react';
import { ShoppingBag } from 'lucide-react';
import type { ItemCarrinho } from '../types';

interface CarrinhoLateralProps {
  carrinho: ItemCarrinho[];
  totalItens: number;
  valorTotal: number;
  onFinalizar: () => void;
}

const CarrinhoLateral: React.FC<CarrinhoLateralProps> = ({
  carrinho,
  totalItens,
  valorTotal,
  onFinalizar,
}) => {
  return (
    <div className="lg:col-span-1 w-full lg:sticky lg:top-44">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-sm w-full">
        
        {/* Cabeçalho do Carrinho */}
        <div className="bg-zinc-900 dark:bg-zinc-800 p-4 text-white flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-xs sm:text-sm tracking-wide uppercase">Seu Carrinho</h2>
          </div>
          <span className="text-xs bg-zinc-800 dark:bg-zinc-700 px-2.5 py-1 rounded-md font-bold">
            {totalItens} un
          </span>
        </div>

        {/* Corpo / Listagem do Carrinho */}
        <div className="p-5 w-full">
          {carrinho.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
                Seu carrinho está vazio.
              </p>
            </div>
          ) : (
            <>
              {/* Lista com rolagem interna controlada para não quebrar a tela */}
              <div className="space-y-2.5 max-h-56 overflow-y-auto mb-4 pr-1 w-full scrollbar-none">
                {carrinho.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800 w-full gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 truncate">
                        {item.nome}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        R$ {item.preco.toFixed(2)} x {item.quantidade}
                      </p>
                    </div>
                    <span className="font-black text-xs sm:text-sm text-amber-500 flex-shrink-0">
                      R$ {(item.preco * item.quantidade).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cálculos de Preço */}
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 space-y-2 w-full">
                <div className="flex items-center justify-between text-xs sm:text-sm text-zinc-500 w-full">
                  <span>Subtotal</span>
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    R$ {valorTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between bg-amber-500/5 dark:bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 w-full">
                  <span className="font-extrabold text-xs sm:text-sm text-zinc-900 dark:text-zinc-200">
                    Total:
                  </span>
                  <span className="text-xl font-black text-amber-500">
                    R$ {valorTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Ação de Finalizar Pedido */}
              <button
                onClick={onFinalizar}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-extrabold py-3.5 rounded-xl transition-colors mt-4 flex items-center justify-center gap-2 shadow-xs text-xs sm:text-sm cursor-pointer"
              >
                Finalizar no WhatsApp
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default CarrinhoLateral;