import { CampoOrdenacaoAlbum, AlbumNovo, AlbumParcial } from "../tipos/album";

export function ehAlbumNovo(valor: unknown): valor is AlbumNovo {
    if(typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        typeof candidato.titulo === 'string' &&
        typeof candidato.artista === 'string' &&
        typeof candidato.ano === 'number' &&
        typeof candidato.faixas === 'number' &&
        typeof candidato.preco === 'number'
    );
}

export function ehAlbumParcial(valor: unknown): valor is AlbumParcial {
    if(typeof valor !== 'object' || valor === null){
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        (candidato.titulo === undefined || typeof candidato.titulo === 'string') &&
        (candidato.artista === undefined || typeof candidato.artista === 'string') &&
        (candidato.ano === undefined || typeof candidato.ano === 'number') &&
        (candidato.faixas === undefined || typeof candidato.faixas === 'number') &&
        (candidato.preco === undefined || typeof candidato.preco === 'number') &&
        (candidato.tocando === undefined || typeof candidato.tocando === 'boolean')
    );
}

const CAMPOS_ORDENACAO_ALBUM: string[] = ['titulo', 'preco', 'ano', 'faixas'];

export function ehCampoOrdenacaoAlbum(valor: string): valor is CampoOrdenacaoAlbum {
    return CAMPOS_ORDENACAO_ALBUM.includes(valor);
}