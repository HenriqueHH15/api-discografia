import { prisma } from "../config/banco";
import { Album as AlbumBanco } from "../generated/prisma/client";
import { FiltrosAlbum, Album, AlbumNovo, AlbumParcial } from '../tipos/album';
import { Pagina } from '../tipos/recurso';

function paraAlbum(registro: AlbumBanco): Album {
    return {
        id: registro.id,
        titulo: registro.titulo,
        artista: registro.artista,
        ano: registro.ano,
        faixas: registro.faixas,
        preco: Number(registro.preco),
        tocando: registro.tocando,
        descricao: registro.descricao ?? undefined,
    };
}

export async function listar(): Promise<Album[]> {
    const registros = await prisma.album.findMany({ orderBy: { id: 'asc' } });
    return registros.map(paraAlbum);
}

export async function buscar(id: number): Promise<Album | undefined> {
    const registro = await prisma.album.findUnique({ where: { id } });
    return registro ? paraAlbum(registro) : undefined;
}

export async function buscarPorTitulo(titulo: string): Promise<Album | undefined> {
    const registro = await prisma.album.findFirst({ where: { titulo } });
    return registro ? paraAlbum(registro) : undefined;
}

export async function buscarPorTituloArtista(titulo: string, artista: string): Promise<Album | undefined> {
    const registro = await prisma.album.findFirst({ where: { titulo, artista } });
    return registro ? paraAlbum(registro) : undefined;
}

export async function criar(dados: AlbumNovo): Promise<Album> {
    const registro = await prisma.album.create({
        data: {
            titulo: dados.titulo,
            artista: dados.artista,
            ano: dados.ano,
            faixas: dados.faixas,
            preco: dados.preco,
            tocando: dados.tocando,
            descricao: dados.descricao,
        },
    });
    return paraAlbum(registro);
}

export async function substituir(id: number, dados: AlbumNovo): Promise<Album | undefined> {
    if (!(await buscar(id))) {
        return undefined;
    }
    const registro = await prisma.album.update({
        where: { id },
        data: {
            titulo: dados.titulo,
            artista: dados.artista,
            ano: dados.ano,
            faixas: dados.faixas,
            preco: dados.preco,
            tocando: dados.tocando,
            descricao: dados.descricao ?? null, //PUT: o que não veio é apagado
        },
    });
    return paraAlbum(registro);
}

export async function atualizar(id: number, dados: AlbumParcial): Promise<Album | undefined> {
    if (!(await buscar(id))) {
        return undefined;
    }
    const registro = await prisma.album.update({
        where: { id },
        data: {
            titulo: dados.titulo,
            artista: dados.artista,
            ano: dados.ano,
            faixas: dados.faixas,
            preco: dados.preco,
            tocando: dados.tocando,
            descricao: dados.descricao, //PATCH: undefined não altera a coluna
        },
    });
    return paraAlbum(registro);
}

export async function remover(id: number): Promise<boolean> {
    const resultado = await prisma.album.deleteMany({ where: { id } });
    return resultado.count > 0;
}

export async function pesquisar(filtros: FiltrosAlbum): Promise<Pagina<Album>> {
    const where = {
        titulo: filtros.busca ? { contains: filtros.busca } : undefined,
        artista: filtros.busca ? { contains: filtros.busca } : undefined,
        preco: { gte: filtros.precoMin, lte: filtros.precoMax },
    };

    const [registros, total] = await Promise.all([
        prisma.album.findMany({
            where,
            orderBy: filtros.ordem ? { [filtros.ordem]: filtros.direcao } : { id: 'asc'},
            skip: (filtros.pagina - 1) * filtros.limite,
            take: filtros.limite,
        }),
        prisma.album.count({ where }),
    ]);

    return {
        dados: registros.map(paraAlbum),
        total,
        pagina: filtros.pagina,
        limite: filtros.limite,
    };
}