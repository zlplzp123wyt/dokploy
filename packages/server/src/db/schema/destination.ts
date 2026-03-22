import { relations } from "drizzle-orm";
import { pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { nanoid } from "nanoid";
import { z } from "zod";
import { organization } from "./account";
import { backups } from "./backups";

export const destinationTypeEnum = pgEnum("destinationType", [
	"s3",
	"gdrive",
	"sftp",
	"ftp",
	"onedrive",
]);

export const destinations = pgTable("destination", {
	destinationType: destinationTypeEnum("destinationType").notNull().default("s3"),
	destinationId: text("destinationId")
		.notNull()
		.primaryKey()
		.$defaultFn(() => nanoid()),
	name: text("name").notNull(),
	provider: text("provider"),
	// S3 fields
	accessKey: text("accessKey"),
	secretAccessKey: text("secretAccessKey"),
	bucket: text("bucket"),
	region: text("region"),
	endpoint: text("endpoint"),
	// Google Drive / OneDrive: service account JSON or OAuth token
	credentials: text("credentials"),
	// SFTP/FTP: host, port, user, password
	host: text("host"),
	port: text("port"),
	username: text("username"),
	password: text("password"),
	// Remote path for non-S3 destinations
	remotePath: text("remotePath"),
	organizationId: text("organizationId")
		.notNull()
		.references(() => organization.id, { onDelete: "cascade" }),
	createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const destinationsRelations = relations(
	destinations,
	({ many, one }) => ({
		backups: many(backups),
		organization: one(organization, {
			fields: [destinations.organizationId],
			references: [organization.id],
		}),
	}),
);

const createSchema = createInsertSchema(destinations, {
	destinationId: z.string(),
	name: z.string().min(1),
	destinationType: z.enum(["s3", "gdrive", "sftp", "ftp", "onedrive"]).default("s3"),
	provider: z.string().optional(),
	accessKey: z.string().optional(),
	bucket: z.string().optional(),
	endpoint: z.string().optional(),
	secretAccessKey: z.string().optional(),
	region: z.string().optional(),
	credentials: z.string().optional(),
	host: z.string().optional(),
	port: z.string().optional(),
	username: z.string().optional(),
	password: z.string().optional(),
	remotePath: z.string().optional(),
});

export const apiCreateDestination = createSchema
	.pick({
		name: true,
		destinationType: true,
		provider: true,
		accessKey: true,
		bucket: true,
		region: true,
		endpoint: true,
		secretAccessKey: true,
		credentials: true,
		host: true,
		port: true,
		username: true,
		password: true,
		remotePath: true,
	})
	.required()
	.extend({
		serverId: z.string().optional(),
	});

export const apiFindOneDestination = z.object({
	destinationId: z.string().min(1),
});

export const apiRemoveDestination = createSchema
	.pick({
		destinationId: true,
	})
	.required();

export const apiUpdateDestination = createSchema
	.pick({
		name: true,
		destinationType: true,
		accessKey: true,
		bucket: true,
		region: true,
		endpoint: true,
		secretAccessKey: true,
		destinationId: true,
		provider: true,
		credentials: true,
		host: true,
		port: true,
		username: true,
		password: true,
		remotePath: true,
	})
	.required()
	.extend({
		serverId: z.string().optional(),
	});
