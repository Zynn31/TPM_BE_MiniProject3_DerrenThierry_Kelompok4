DELETE FROM `Tagihan`;

ALTER TABLE `Tagihan` ADD COLUMN `gambar` VARCHAR(191) NULL,
    ADD COLUMN `userId` INTEGER NOT NULL;

CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL DEFAULT '',
    `password` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE INDEX `Tagihan_userId_idx` ON `Tagihan`(`userId`);

ALTER TABLE `Tagihan` ADD CONSTRAINT `Tagihan_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
