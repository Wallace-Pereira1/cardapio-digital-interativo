import React, { useState, useMemo } from 'react';
import { ShoppingBag, Plus, Minus } from 'lucide-react';
import Navbar from './Navbar';

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  foto: string;
  categoria: string;
}

interface ItemCarrinho {
  id: string;
  nome: string;
  preco: number;
  quantidade: number;
}

type Categoria = 'Todos' | 'Burgers Premium' | 'Entradas & Aconchego' | 'Bebidas & Refrescos' | 'Sobremesas';

const CardapioDigital: React.FC = () => {
  const produtos: Produto[] = [
    {
      id: 'b1',
      nome: 'Combo Extra Burger',
      descricao: 'Dois blends artesanais de 150g, cheddar derretido, bacon crocante e maionese da casa em pão brioche selado na manteiga.',
      preco: 42.90,
      foto: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop',
      categoria: 'Burgers Premium',
    },
    {
      id: 'b2',
      nome: 'Burger de Frango',
      descricao: 'Blend de peito de frango grelhado, queijo prato, alface americana, tomate fresco e molho artesanal especial.',
      preco: 34.90,
      foto: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=500&auto=format&fit=crop',
      categoria: 'Burgers Premium',
    },
    {
      id: 'b3',
      nome: 'Gorgonzola & Cebola Caramelizada',
      descricao: 'Blend artesanal de 150g, creme de gorgonzola premium e cebola caramelizada reduzida em cerveja preta.',
      preco: 46.00,
      foto: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=500&auto=format&fit=crop',
      categoria: 'Burgers Premium',
    },
    {
      id: 'e1',
      nome: 'Batata Frita Tradicional',
      descricao: 'Batatas fritas crocantes e douradas, salpicadas com sal grosso. Acompanha maionese de alho negro.',
      preco: 22.00,
      foto: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=500&auto=format&fit=crop',
      categoria: 'Entradas & Aconchego',
    },
    {
      id: 'e2',
      nome: 'Anéis de Cebola Crocantes',
      descricao: 'Anéis de cebola gigantes empanados em farinha panko super crocante. Acompanha molho barbecue.',
      preco: 19.90,
      foto: 'https://images.unsplash.com/photo-1639024471283-2da7b3c6a267?q=80&w=500&auto=format&fit=crop',
      categoria: 'Entradas & Aconchego',
    },
    {
      id: 'e3',
      nome: 'Coxinhas de Costela (6 un)',
      descricao: 'Coxinhas artesanais sem massa, recheadas com costela bovina desfiada lentamente e catupiry original.',
      preco: 28.90,
      foto: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=500&auto=format&fit=crop',
      categoria: 'Entradas & Aconchego',
    },
    {
      id: 'd1',
      nome: 'Cerveja Artesanal',
      descricao: 'Caneca de cerveja artesanal gelada, com espuma cremosa. Perfeita para acompanhar seu burger.',
      preco: 14.00,
      foto: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=500&auto=format&fit=crop',
      categoria: 'Bebidas & Refrescos',
    },
    {
      id: 'd2',
      nome: 'Suco Natural de Laranja (500ml)',
      descricao: 'Suco puro da fruta, espremido na hora. Sem adição de açúcar ou água.',
      preco: 11.90,
      foto: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=500&auto=format&fit=crop',
      categoria: 'Bebidas & Refrescos',
    },
    {
      id: 'd3',
      nome: 'Milkshake de Chocolate',
      descricao: 'Milkshake cremoso de chocolate belga com calda de chocolate derretida no topo.',
      preco: 15.00,
      foto: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=500&auto=format&fit=crop',
      categoria: 'Bebidas & Refrescos',
    },
    {
      id: 's1',
      nome: 'Brownie com Gelato de Baunilha',
      descricao: 'Brownie aquecido de chocolate meio amargo com nozes, servido com uma bola de gelato de baunilha madagascar.',
      preco: 24.90,
      foto: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=500&auto=format&fit=crop',
      categoria: 'Sobremesas',
    },
    {
      id: 's2',
      nome: 'Pudim de Leite Moça Perfeito',
      descricao: 'Pudim liso, ultra cremoso e sem furinhos, com calda de caramelo dourada.',
      preco: 16.00,
      foto: 'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?q=80&w=500&auto=format&fit=crop',
      categoria: 'Sobremesas',
    },
  ];

  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>('Todos');

  const categorias: Categoria[] = ['Todos', 'Burgers Premium', 'Entradas & Aconchego', 'Bebidas & Refrescos', 'Sobremesas'];

  const produtosFiltrados = useMemo(() => {
    if (categoriaAtiva === 'Todos') return produtos;
    return produtos.filter((p) => p.categoria === categoriaAtiva);
  }, [categoriaAtiva]);

  const adicionarAoCarrinho = (produto: Produto) => {
    setCarrinho((prev) => {
      const itemExistente = prev.find((item) => item.id === produto.id);
      if (itemExistente) {
        return prev.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      return [...prev, { id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1 }];
    });
  };

  const removerDoCarrinho = (id: string) => {
    setCarrinho((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0)
    );
  };

  const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
  const valorTotal = carrinho.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

  const finalizarPedidoWhatsApp = () => {
    if (carrinho.length === 0) return;
    let mensagem = '*🍔 NOVO PEDIDO - Bistrô & Co. Gastronomia*\n\n*Itens do Pedido:*\n';
    carrinho.forEach((item) => {
      mensagem += `• ${item.nome} (x${item.quantidade}) - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    mensagem += `\n*Valor Total: R$ ${valorTotal.toFixed(2)}*`;
    window.open(`https://wa.me/5521999999999?text=${encodeURIComponent(mensagem)}`, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex flex-col items-center">
      <Navbar 
        categorias={categorias} 
        categoriaAtiva={categoriaAtiva} 
        setCategoriaAtiva={setCategoriaAtiva} 
        totalItens={totalItens} 
      />

      <main className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start w-full">
          
          {/* GRID DE PRODUTOS */}
          <div className="lg:col-span-3 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
              {produtosFiltrados.map((produto) => {
                const itemCarrinho = carrinho.find((item) => item.id === produto.id);
                const quantidade = itemCarrinho?.quantidade || 0;

                return (
                  <div
                    key={produto.id}
                    className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 hover:shadow-md transition-all duration-200 flex flex-col h-full w-full"
                  >
                    <div className="w-full h-48 bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative">
                      <img src={produto.foto} alt={produto.nome} className="w-full h-full object-cover" />
                      {quantidade > 0 && (
                        <span className="absolute top-3 right-3 bg-amber-500 text-white font-black px-3 py-1 rounded-lg text-xs shadow-xs">
                          {quantidade}x no carrinho
                        </span>
                      )}
                    </div>

                    {/* p-6 recua o conteúdo das bordas; gap-6 separa os blocos internamente */}
                    <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1">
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

                        {/* Botões Gordinhos (py-3.5 px-4) com espaçamento superior mt-2 para desgrudar do texto */}
                        <div className="flex gap-3 w-full mt-2">
                          <button
                            onClick={() => removerDoCarrinho(produto.id)}
                            disabled={quantidade === 0}
                            className="flex-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-800 dark:text-zinc-200 font-extrabold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer"
                          >
                            <Minus className="w-4 h-4 flex-shrink-0" /> <span>Menos</span>
                          </button>
                          <button
                            onClick={() => adicionarAoCarrinho(produto)}
                            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer shadow-xs"
                          >
                            <Plus className="w-4 h-4 flex-shrink-0" /> <span>Mais</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PAINEL DO CARRINHO */}
          <div className="lg:col-span-1 w-full lg:sticky lg:top-44">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-sm w-full">
              <div className="bg-zinc-900 dark:bg-zinc-800 p-4 text-white flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-500" />
                  <h2 className="font-bold text-xs sm:text-sm tracking-wide uppercase">Seu Carrinho</h2>
                </div>
                <span className="text-xs bg-zinc-800 dark:bg-zinc-700 px-2.5 py-1 rounded-md font-bold">
                  {totalItens} un
                </span>
              </div>

              <div className="p-5 w-full">
                {carrinho.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">Seu carrinho está vazio.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto mb-4 pr-1 w-full">
                      {carrinho.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800 w-full gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 truncate">{item.nome}</p>
                            <p className="text-[11px] text-zinc-400">R$ {item.preco.toFixed(2)} x {item.quantidade}</p>
                          </div>
                          <span className="font-black text-xs sm:text-sm text-amber-500 flex-shrink-0">
                            R$ {(item.preco * item.quantidade).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 space-y-2 w-full">
                      <div className="flex items-center justify-between text-xs sm:text-sm text-zinc-500 w-full">
                        <span>Subtotal</span>
                        <span className="font-bold text-zinc-700 dark:text-zinc-300">R$ {valorTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between bg-amber-500/5 dark:bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 w-full">
                        <span className="font-extrabold text-xs sm:text-sm text-zinc-900 dark:text-zinc-200">Total:</span>
                        <span className="text-xl font-black text-amber-500">R$ {valorTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={finalizarPedidoWhatsApp}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-extrabold py-3.5 rounded-xl transition-colors mt-4 flex items-center justify-center gap-2 shadow-xs text-xs sm:text-sm cursor-pointer"
                    >
                      Finalizar no WhatsApp
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CardapioDigital;