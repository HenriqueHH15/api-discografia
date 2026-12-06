export type Direcao = 'asc' | 'desc';

//resposta paginada de qualquer recurso
export interface Pagina<T> {
    dados: T[];
    total: number;
    pagina: number;
    limite: number;
}