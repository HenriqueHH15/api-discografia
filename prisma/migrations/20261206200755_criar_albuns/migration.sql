-- CreateTable
CREATE TABLE `albuns` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(100) NOT NULL,
    `artista` VARCHAR(100) NOT NULL,
    `ano` INTEGER NOT NULL,
    `faixas` INTEGER NOT NULL,
    `preco` DECIMAL(10, 2) NOT NULL,
    `tocando` BOOLEAN NOT NULL DEFAULT false,
    `descricao` VARCHAR(255) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
