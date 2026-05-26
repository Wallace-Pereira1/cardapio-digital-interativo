import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import logo from '../assets/logo.png';

interface NavbarProps {
  categorias: string[];
  categoriaAtiva: string;
  setCategoriaAtiva: (categoria: any) => void;
  totalItens: number;
  onAbrirCarrinho: () => void;
  termoBusca: string;
  onBuscaChange: (busca: string) => void; // Prop para controlar a pesquisa
}

const Navbar: React.FC<NavbarProps> = ({
  categorias,
  categoriaAtiva,
  setCategoriaAtiva,
  totalItens,
  onAbrirCarrinho,
  termoBusca,
  onBuscaChange,
}) => {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* LINHA PRINCIPAL DA NAVBAR */}
        <div className="flex items-center justify-between py-4 sm:py-5 gap-4 w-full">
          
          {/* Lado Esquerdo: Menu Hambúrguer (Mobile) e Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMenuAberto(!menuAberto)}
              className="lg:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer text-zinc-800 dark:text-zinc-200"
            >
              {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
              <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
              Bistrô & Co. <span className="text-amber-500 font-normal text-sm ml-0.5 hidden sm:inline">Gastronomia</span>
            </h1>
          </div>

          {/* Centro: Barra de Pesquisa (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar no cardápio..."
              value={termoBusca}
              onChange={(e) => onBuscaChange(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-zinc-100 text-sm pl-10 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/60 focus:outline-hidden focus:border-amber-500 dark:focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Lado Direito: Status e Sacola */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950/40 rounded-full border border-green-200/50 dark:border-green-900/50">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
                Cozinha Aberta
              </span>
            </div>

            <button 
              onClick={onAbrirCarrinho}
              className="relative p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer flex items-center justify-center text-zinc-800 dark:text-zinc-200"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItens > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItens}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Barra de Pesquisa Integrada (Mobile/Tablet) */}
        <div className="md:hidden pb-4 w-full relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Buscar no cardápio..."
            value={termoBusca}
            onChange={(e) => onBuscaChange(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-zinc-100 text-sm pl-10 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/60 focus:outline-hidden focus:border-amber-500 dark:focus:border-amber-500 transition-colors"
          />
        </div>

        {/* FILTROS DE CATEGORIAS (Escondido no mobile se o menu hambúrguer estiver fechado) */}
        <div className={`py-4 border-t border-zinc-100 dark:border-zinc-800/60 w-full lg:block ${menuAberto ? 'block' : 'hidden lg:block'}`}>
          <div className="flex gap-2 overflow-x-auto lg:flex-wrap pb-1 lg:pb-0 scrollbar-none scroll-smooth w-full">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategoriaAtiva(cat);
                  setMenuAberto(false); // Fecha o menu mobile após escolher
                }}
                className={`px-5 py-2.5 rounded-full font-extrabold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer flex-shrink-0 ${
                  categoriaAtiva === cat
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;