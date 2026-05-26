import React, { useState, useMemo } from 'react';
import Navbar from './Navbar';
import CardProduto from './CardProduto';
import ModalDetalhes from './ModalDetalhes';
import CarrinhoLateral from './CarrinhoLateral';
import CarrinhoModal from './CarrinhoModal';

import { produtos } from '../data/produtos';
import type { Produto, ItemCarrinho, Categoria } from '../types';

const CardapioDigital: React.FC = () => {
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>('Todos');
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  const [carrinhoAberto, setCarrinhoAberto] = useState<boolean>(false);
  const [termoBusca, setTermoBusca] = useState<string>(''); // Novo estado de pesquisa

  const categorias: Categoria[] = ['Todos', 'Burgers Premium', 'Entradas & Aconchego', 'Bebidas & Refrescos', 'Sobremesas'];

  // Filtro Combinado Avançado: Categoria + Termo de Busca
  const produtosFiltrados = useMemo(() => {
    return produtos.filter((p) => {
      const correspondeCategoria = categoriaAtiva === 'Todos' || p.categoria === categoriaAtiva;
      const correspondeBusca = p.nome.toLowerCase().includes(termoBusca.toLowerCase()) || 
                                p.descricao.toLowerCase().includes(termoBusca.toLowerCase());
      return correspondeCategoria && correspondeBusca;
    });
  }, [categoriaAtiva, termoBusca]);

  const totalItens = useMemo(() => {
    return carrinho.reduce((sum, item) => sum + item.quantidade, 0);
  }, [carrinho]);

  const valorTotal = useMemo(() => {
    return carrinho.reduce((sum, item) => sum + item.preco * item.quantidade, 0);
  }, [carrinho]);

  const obterQuantidadeNoCarrinho = (id: string) => {
    const item = carrinho.find((i) => i.id === id);
    return item ? item.quantidade : 0;
  };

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
    setCarrinho((prev) => {
      const itemExistente = prev.find((item) => item.id === id);
      if (!itemExistente) return prev;
      if (itemExistente.quantidade === 1) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item
      );
    });
  };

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
        onAbrirCarrinho={() => setCarrinhoAberto(true)}
        termoBusca={termoBusca}
        onBuscaChange={setTermoBusca} // Injeta o controle de busca na Navbar
      />

      <main className="flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start w-full">
          
          {/* Listagem de produtos ou aviso de busca vazia */}
          <div className="lg:col-span-3 w-full">
            {produtosFiltrados.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/60 dark:border-zinc-800 p-8">
                <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg">
                  Nenhum item encontrado para "{termoBusca}"
                </p>
                <button 
                  onClick={() => setTermoBusca('')}
                  className="mt-4 bg-amber-500 text-white font-extrabold px-6 py-2.5 rounded-xl text-sm cursor-pointer shadow-xs hover:bg-amber-600 transition-colors"
                >
                  Limpar pesquisa
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
                {produtosFiltrados.map((produto) => (
                  <CardProduto
                    key={produto.id}
                    produto={produto}
                    quantidade={obterQuantidadeNoCarrinho(produto.id)}
                    onAdicionar={adicionarAoCarrinho}
                    onRemover={removerDoCarrinho}
                    onSelecionar={setProdutoSelecionado}
                  />
                ))}
              </div>
            )}
          </div>

          <CarrinhoLateral 
            carrinho={carrinho}
            totalItens={totalItens}
            valorTotal={valorTotal}
            onFinalizar={finalizarPedidoWhatsApp}
          />

        </div>
      </main>

      {carrinhoAberto && (
        <CarrinhoModal 
          carrinho={carrinho}
          totalItens={totalItens}
          valorTotal={valorTotal}
          onFechar={() => setCarrinhoAberto(false)}
          onAdicionar={adicionarAoCarrinho}
          onRemover={removerDoCarrinho}
          onFinalizar={finalizarPedidoWhatsApp}
        />
      )}

      {produtoSelecionado && (
        <ModalDetalhes 
          produto={produtoSelecionado}
          carrinho={carrinho}
          onFechar={() => setProdutoSelecionado(null)}
          onAdicionar={adicionarAoCarrinho}
          onRemover={removerDoCarrinho}
        />
      )}
    </div>
  );
};

export default CardapioDigital;