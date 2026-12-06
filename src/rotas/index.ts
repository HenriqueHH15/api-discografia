import { Router } from "express";
import { albunsRotas } from "./albuns.rotas";

export const rotas = Router();

rotas.use('/albuns', albunsRotas);
// Novos recursos entram aqui, uma linha cada:
// rotas.use('/categorias', categoriasRotas);