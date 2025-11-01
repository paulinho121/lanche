CREATE TABLE `historicoStatusPedido` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pedidoId` int NOT NULL,
	`statusAnterior` varchar(64),
	`statusNovo` varchar(64) NOT NULL,
	`mudadoEm` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `historicoStatusPedido_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `itemsPedido` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pedidoId` int NOT NULL,
	`produtoId` int NOT NULL,
	`quantidade` int NOT NULL,
	`precoUnitarioCentavos` int NOT NULL,
	`subtotalCentavos` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `itemsPedido_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pedidos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`numeroPedido` int NOT NULL,
	`clienteId` varchar(64) NOT NULL,
	`status` enum('pendente','preparando','pronto','entregue','cancelado') NOT NULL DEFAULT 'pendente',
	`totalCentavos` int NOT NULL,
	`metadoPagamento` varchar(64) NOT NULL DEFAULT 'pendente',
	`statusPagamento` enum('pendente','pago','cancelado') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`prontoEm` timestamp,
	CONSTRAINT `pedidos_id` PRIMARY KEY(`id`),
	CONSTRAINT `pedidos_numeroPedido_unique` UNIQUE(`numeroPedido`)
);
--> statement-breakpoint
CREATE TABLE `produtos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`descricao` text,
	`preco` int NOT NULL,
	`imagem` varchar(512),
	`ativo` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `produtos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','preparador') NOT NULL DEFAULT 'user';