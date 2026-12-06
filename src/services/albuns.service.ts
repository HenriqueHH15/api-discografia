import { ErroNegocio } from "../erros/erro-negocio";
import * as repositorio from "../repositorios/albuns.repositorio";
import { Estatisticas, FiltrosAlbum, Album, AlbumNovo, AlbumParcial } from "../tipos/album"
import { Pagina } from "../tipos/recurso.js";

function garantirEncontrado(album: Album | undefined): Album {
    if (!album) {
        throw new ErroNegocio('nao-encontrado', 'Album não encontrado');
    }
    return album;
}

function validarPreco(preco: number | undefined): void {
    if (preco !== undefined && preco <= 0) {
        throw new ErroNegocio('regra-violada', 'O preço deve ser maior que zero');
    }
}

function validarFaixas(faixas: number | undefined): void {
    if (faixas !== undefined && (faixas <= 0 || faixas > 50)) {
        throw new ErroNegocio('regra-violada', 'O número de faixas deve estar entre 1 e 50');
    }
}

function validarAno(ano: number | undefined): void {
    if (ano !== undefined && (ano < 1900 || ano > 2026)) {
        throw new ErroNegocio('regra-violada', 'O ano deve estar entre 1900 e 2026');
    }
}

async function garantirTituloDisponivel(titulo: string | undefined, artista: string | undefined, idAtual?: number): Promise<void> {
    if (titulo === undefined || artista === undefined) {
        return;
    }
    const existente = await repositorio.buscarPorTituloArtista(titulo, artista);
    if (existente && existente.id !== idAtual) {
        throw new ErroNegocio('conflito', `Já existe um album com o título "${titulo}" para o artista "${artista}"`);
    }
}

export function pesquisar(filtros: FiltrosAlbum): Promise<Pagina<Album>> {
    return repositorio.pesquisar(filtros);
}

export async function buscar(id: number): Promise<Album> {
    return garantirEncontrado(await repositorio.buscar(id));
}

export async function criar(dados: AlbumNovo): Promise<Album> {
    validarPreco(dados.preco);
    validarFaixas(dados.faixas);
    validarAno(dados.ano);
    await garantirTituloDisponivel(dados.titulo, dados.artista);
    return repositorio.criar({ ...dados, tocando: dados.tocando ?? false });
}

export async function substituir(id: number, dados: AlbumNovo): Promise<Album> {
    await buscar(id);
    validarPreco(dados.preco);
    validarFaixas(dados.faixas);
    validarAno(dados.ano);
    await garantirTituloDisponivel(dados.titulo, dados.artista, id);
    return garantirEncontrado(
        await repositorio.substituir(id, { ...dados, tocando: dados.tocando ?? false})
    );
}

export async function atualizar(id: number, dados: AlbumParcial): Promise<Album> {
    await buscar(id);
    validarPreco(dados.preco);
    validarFaixas(dados.faixas);
    validarAno(dados.ano);
    await garantirTituloDisponivel(dados.titulo, dados.artista, id);
    return garantirEncontrado(await repositorio.atualizar(id, dados));
}

export async function remover(id: number): Promise<void> {
    const album = await buscar(id);
    if (album.tocando) {
        throw new ErroNegocio('conflito', 'Album que está tocando não pode ser removido. Pare a reprodução antes.');
    }
    await repositorio.remover(id);
}

export async function estatisticas(): Promise<Estatisticas> {
    const albuns = await repositorio.listar();
    return {
        total: albuns.length,
        valorEmEstoque: albuns.reduce(
            (total, album) => total + album.preco, 0
        ),
        tocandoAgora: albuns.reduce(
            (contador, album) => album.tocando ? contador + 1 : contador, 0
        ),
    };
}