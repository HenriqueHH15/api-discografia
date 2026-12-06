import { Direcao } from "./recurso";

export interface Album {
    readonly id: number;
    titulo: string;
    artista: string;
    ano: number;
    faixas: number;
    preco: number;
    tocando: boolean;
    descricao?: string;
}

export type AlbumNovo = Omit<Album, 'id'>;

export type AlbumParcial = Partial<AlbumNovo>;

export type CampoOrdenacaoAlbum = 'titulo' | 'preco' | 'ano' | 'faixas';

export interface FiltrosAlbum {
    busca?: string;
    precoMin?: number;
    precoMax?: number;
    ordem?: CampoOrdenacaoAlbum;
    direcao: Direcao;
    pagina: number;
    limite: number;
}

export interface Estatisticas {
    total: number;
    valorEmEstoque: number;
    tocandoAgora: number;
}