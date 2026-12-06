import { Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import * as servico from '../services/albuns.service';
import { StatusHttp } from '../tipos/http';
import { FiltrosAlbum } from '../tipos/album';
import { ehCampoOrdenacaoAlbum, ehAlbumNovo, ehAlbumParcial } from '../validacao/album.validacao';
import { lerId, lerInteiro, lerNumero, lerTexto } from '../validacao/leitura';

type RequisicaoComId = Request<{ id: string }>;

function obterId(req: RequisicaoComId): number {
    const id = lerId(req.params.id);
    if (id === undefined) {
        throw new ErroHttp(StatusHttp.RequisicaoInvalida, 'Id inválido');
    }
    return id;
}

function obterFiltros(query: Request['query']): FiltrosAlbum {
    const pagina = lerInteiro(query.pagina, 1);
    const limite = lerInteiro(query.limite, 10);
    const precoMin = lerNumero(query.precoMin);
    const precoMax = lerNumero(query.precoMax);
    const ordem = lerTexto(query.ordem);
    const direcao = lerTexto(query.direcao) ?? 'asc';
    if (pagina === undefined || limite === undefined || limite > 100) {
        throw new ErroHttp(StatusHttp.RequisicaoInvalida, 'pagina e limite devem ser inteiros positivos (limite máximo: 100)');
    }
    if (Number.isNaN(precoMin) || Number.isNaN(precoMax)) {
        throw new ErroHttp(StatusHttp.RequisicaoInvalida, 'precoMin e precoMax devem ser números');
    }
    if (ordem !== undefined && !ehCampoOrdenacaoAlbum(ordem)) {
        throw new ErroHttp(StatusHttp.RequisicaoInvalida, 'ordem deve ser titulo, preco, ano ou faixas');
    }
    if (direcao !== 'asc' && direcao !== 'desc') {
        throw new ErroHttp(StatusHttp.RequisicaoInvalida, 'direcao deve ser asc ou desc');
    }
    return { busca: lerTexto(query.busca), precoMin, precoMax, ordem, direcao, pagina, limite };
}

export async function listar(req: Request, res: Response): Promise<void> {
    const resultado = await servico.pesquisar(obterFiltros(req.query));
    res.status(StatusHttp.OK).json(resultado);
}

export async function buscar(req: RequisicaoComId, res: Response): Promise<void> {
    const album = await servico.buscar(obterId(req));
    res.status(StatusHttp.OK).json(album);
}

export async function criar(req: Request, res: Response): Promise<void> {
    const corpo: unknown = req.body;
    if (!ehAlbumNovo(corpo)) {
        throw new ErroHttp(StatusHttp.EntidadeInvalida, 'Campos obrigatórios: titulo, artista, ano, faixas e preco');
    }
    const novo = await servico.criar(corpo);
    res.status(StatusHttp.Criado).location(`/albuns/${novo.id}`).json(novo);
}

export async function estatisticas(req: Request, res: Response): Promise<void> {
    res.status(StatusHttp.OK).json(await servico.estatisticas());
}

export async function substituir(req: RequisicaoComId, res: Response): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;
    if (!ehAlbumNovo(corpo)) {
        throw new ErroHttp(StatusHttp.EntidadeInvalida, 'Campos obrigatórios: titulo, artista, ano, faixas e preco');
    }
    res.status(StatusHttp.OK).json(await servico.substituir(id, corpo));
}

export async function atualizar(req: RequisicaoComId, res: Response): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;
    if (!ehAlbumParcial(corpo)) {
        throw new ErroHttp(StatusHttp.EntidadeInvalida, 'Campos com tipo inválido');
    }
    res.status(StatusHttp.OK).json(await servico.atualizar(id, corpo));
}

export async function remover(req: RequisicaoComId, res: Response): Promise<void> {
    await servico.remover(obterId(req));
    res.status(StatusHttp.SemConteudo).end();
}