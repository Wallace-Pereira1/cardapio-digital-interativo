import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  categorias: string[];
  categoriaAtiva: string;
  setCategoriaAtiva: (categoria: any) => void;
  totalItens: number;
}

const Navbar: React.FC<NavbarProps> = ({
  categorias,
  categoriaAtiva,
  setCategoriaAtiva,
  totalItens,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Linha Principal da Navbar (py-6 garante a altura robusta da barra do topo) */}
        <div className="flex items-center justify-between py-6 gap-4 w-full">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Bistrô & Co. <span className="text-amber-500 font-normal text-base ml-1 hidden sm:inline">Gastronomia</span>
          </h1>

          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950/40 rounded-full border border-green-200/50 dark:border-green-900/50">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs sm:text-sm font-bold text-green-700 dark:text-green-400 whitespace-nowrap">
              Cozinha Aberta
            </span>
          </div>

          <div className="relative p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-zinc-800 dark:text-zinc-200" />
            {totalItens > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                {totalItens}
              </span>
            )}
          </div>
        </div>

        {/* Linha das Categorias (Filtros) */}
        <div className="py-4 border-t border-zinc-100 dark:border-zinc-800/60 w-full">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none scroll-smooth w-full">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaAtiva(cat)}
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