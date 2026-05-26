export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  foto: string;
  categoria: string;
  detalhesInclusos?: string[];
}

export interface ItemCarrinho {
  id: string;
  nome: string;
  preco: number;
  quantidade: number;
}

export type Categoria = 'Todos' | 'Burgers Premium' | 'Entradas & Aconchego' | 'Bebidas & Refrescos' | 'Sobremesas';