-- Add destination type enum
CREATE TYPE "public"."destinationType" AS ENUM('s3', 'gdrive', 'sftp', 'ftp', 'onedrive');--> statement-breakpoint

-- Add new columns to destination table
ALTER TABLE "destination" ADD COLUMN "destinationType" "destinationType" DEFAULT 's3' NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "credentials" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "host" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "port" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "username" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "password" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "remotePath" text;--> statement-breakpoint

-- Make S3-specific columns nullable (they're not needed for all destination types)
ALTER TABLE "destination" ALTER COLUMN "accessKey" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ALTER COLUMN "secretAccessKey" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ALTER COLUMN "bucket" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ALTER COLUMN "region" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ALTER COLUMN "endpoint" DROP NOT NULL;
