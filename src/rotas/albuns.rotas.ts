import { Router } from "express";
import * as controller from '../controllers/albuns.controller';
import { exigirJson } from '../middlewares/exigir-json';
import { metodoNaoPermitido } from '../middlewares/metodo-nao-permitido';

export const albunsRotas = Router();

albunsRotas.route('/')
    .get(controller.listar)
    .post(exigirJson, controller.criar)
    .all(metodoNaoPermitido);

albunsRotas.get('/estatisticas', controller.estatisticas);

albunsRotas.route('/:id')
    .get(controller.buscar)
    .put(exigirJson, controller.substituir)
    .patch(exigirJson, controller.atualizar)
    .delete(controller.remover)
    .all(metodoNaoPermitido);