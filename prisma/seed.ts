import { prisma } from "../src/config/banco";

const albuns = [
    { titulo: 'Thriller', artista: 'Michael Jackson', ano: 1982, faixas: 9, preco: 300 },
    { titulo: 'Help!', artista: 'The Beatles', ano: 1965, faixas: 14, preco: 350 },
    { titulo: 'Songs From The Big Chair', artista: 'Tears For Fears', ano: 1985, faixas: 8, preco: 200 },
    { titulo: 'Spirits Having Flown', artista: 'Bee Gees', ano: 1979, faixas: 10, preco: 250 },
    { titulo: 'Currents', artista: 'Tame Impala', ano: 2015, faixas: 13, preco: 500, tocando: true },
    { titulo: 'Hybrid Theory', artista: 'Linkin Park', ano: 2000, faixas: 12, preco: 420 },
    { titulo: 'Random Access Memories', artista: 'Daft Punk', ano: 2013, faixas: 13, preco: 400, tocando: true },
    { titulo: 'A Rush of Blood to the Head', artista: 'Coldplay', ano: 2002, faixas: 11, preco: 375 },
    { titulo: 'Crazy World', artista: 'Scorpions', ano: 1990, faixas: 11, preco: 220 },
    { titulo: 'A Night At The Opera', artista: 'Queen', ano: 1975, faixas: 12, preco: 550 },
];

async function semear(): Promise<void> {
    await prisma.album.deleteMany(); //começa do zero
    await prisma.album.createMany({ data: albuns });
    console.log(`${albuns.length} albuns cadastrados.`);
}

semear()
    .catch((erro) => {
        console.error(erro);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());