CREATE TABLE `application` (
	`id` varchar(36) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`logo_title` varchar(128),
	`company_name` varchar(128),
	`title` varchar(255) NOT NULL,
	`job_url` varchar(2048),
	`description` text,
	`minimum_salary` decimal(15,2),
	`maximum_salary` decimal(15,2),
	`location` varchar(128),
	`location_type` varchar(12),
	`employment_type` varchar(16),
	`apply_date` date NOT NULL,
	`application_status` varchar(32) NOT NULL DEFAULT 'applied',
	`notes` text,
	`created_at` timestamp(3) NOT NULL DEFAULT (now()),
	`updated_at` timestamp(3) NOT NULL DEFAULT (now()),
	CONSTRAINT `application_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `application` ADD CONSTRAINT `application_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;