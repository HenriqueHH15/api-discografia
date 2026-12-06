# api-discografia

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-UI-85EA2D?logo=swagger&logoColor=black)

## 📖 Descrição

> Esta API foi desenvolvida como **projeto final** da disciplina de **Desenvolvimento Back-end II** do curso de **Tecnologia em Sistemas para Internet** no **IFES - Campus Santa Teresa**. Ela possui atualmente um recurso de **Álbuns** e suas rotas, salvando e consultando dados em um **banco de dados** através do **Prisma**.

---

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/)
- [Express 5](https://expressjs.com/)
- [Prisma 7](https://www.prisma.io/) (ORM)
- [Swagger UI](https://swagger.io/tools/swagger-ui/) (documentação interativa da API)
- Arquitetura **MVC** (Model-View-Controller)

---

## 🗂️ Estrutura do Projeto

```
.
├── docs/                    # Configuração do Swagger
├── prisma/
│   ├── schema.prisma        # Modelos do banco de dados
│   ├── migrations/          # Histórico de migrations
│   └── seed.ts              # Script de seed
├── src/
│   ├── config/              # Arquivos de configuração (variáveis de ambiente, banco de dados e documentação)
│   ├── controllers/         # Controllers (lógica de entrada/saída das rotas)
│   ├── erros/               # Arquivos que tratam dos erros da API
│   ├── repositorios/        # Repositórios (acesso ao banco de dados)
│   ├── rotas/               # Definição das rotas
│   ├── middlewares/         # Middlewares (autenticação, validação, erros...)
│   ├── services/            # Serviços (regras de negócio)
│   ├── validacao/           # Validação (os dados são validados aqui)
│   ├── tipos/               # Tipos (os tipos usados no TypeScripts)
│   ├── app.ts               # Configuração do Express
│   └── server.ts            # Inicialização do servidor
├── prisma7.config.ts        # Configuração do Prisma 7
├── .env.example             # Exemplo de variáveis de ambiente
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## ✅ Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) **v20.19 ou superior** (requisito do Prisma 7)
- [npm](https://www.npmjs.com/) (já vem com o Node.js)
- Um banco de dados em execução (ex.: PostgreSQL, MySQL, SQLite) compatível com o seu `schema.prisma`

---

## 🚀 Como rodar a aplicação

### 1. Clone o repositório

```bash
git clone https://github.com/HenriqueHH15/api-discografia.git
```

### 2. Acesse a pasta do projeto

```bash
cd api-discografia
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Crie o arquivo `.env`

Copie o arquivo de exemplo:

```bash
# Linux / macOS
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Em seguida, abra o `.env` e preencha as variáveis:

```env
# Porta do servidor HTTP (obrigatória)
PORTA=3000

# development | production | test
NODE_ENV=development

# Tamanho máximo do corpo das requisições
LIMITE_CORPO=10kb

# Conexão para o banco de dados
DATABASE_URL="mysql://usuario:senha@localhost:3306/api_discografia"
```

> ⚠️ **Nunca** envie o arquivo `.env` para o repositório. Verifique se ele está listado no `.gitignore`.

### 5. Gere o Prisma Client

```bash
npx prisma generate
```

> No Prisma 7, o client é gerado no diretório definido no `generator` do `schema.prisma` e as configurações (como a URL do banco e o comando de seed) ficam no arquivo `prisma.config.ts`.

### 6. Execute as migrations

Cria as tabelas no banco de dados:

```bash
npx prisma migrate dev
```

> Em ambiente de produção, utilize `npx prisma migrate deploy`.

### 7. Execute a seed

Popula o banco com os dados iniciais:

```bash
npx prisma db seed
```

> No Prisma 7, a seed **não** é executada automaticamente após o `migrate dev`, por isso é necessário rodar este comando manualmente.

### 8. Inicie o servidor

```bash
# Modo desenvolvimento
npm run dev

# Modo produção
npm start
```

A API estará disponível em: **http://localhost:3000**

---

## 📚 Documentação da API (Swagger)

Com a aplicação em execução, acesse a documentação interativa em:

👉 **http://localhost:3000/docs**

---

## 🧭 Rotas da API

> Atualmente, a API conta apenas com o recurso Albuns.

### Albuns

| Método | Rota                   | Descrição                             |
| ------ | ---------------------- | ------------------------------------- |
| GET    | `/albuns`              | Lista todos os registros              |
| GET    | `/albuns/estatisticas` | Mostra algumas informações do recurso |
| GET    | `/albuns/:id`          | Busca um registro por ID              |
| POST   | `/albuns`              | Cria um novo registro                 |
| PUT    | `/albuns/:id`          | Substitui um registro                 |
| PATCH  | `/albuns/:id`          | Atualiza um registro parcialmente     |
| DELETE | `/albuns/:id`          | Remove um registro                    |

---

## 📏 Regras de Negócio

> Regras do recurso **Albuns**:

- **RN01** — O título do álbum não pode repetir em um mesmo artista. Status: **409**
- **RN02** — O número de faixas deve estar entre 1 e 50. Status: **422**
- **RN03** — Um álbum que está com o atributo *tocando = true* não pode ser removido. Status: **409**

---

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`)
3. Faça commit das alterações (`git commit -m 'feat: minha nova feature'`)
4. Envie para a sua branch (`git push origin feature/minha-feature`)
5. Abra um Pull Request
