import dotenv from "dotenv";
import {z} from "zod";
dotenv.config();

const envSchema=z.object({
    PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    NODE_ENV:z.enum(["development","production","test"]).default("development"),
     MONGODB_URI: z.string().min(1, "MongoDB URI is required"),
});

const result=envSchema.safeParse(process.env);

if (!result.success) {
    console.error("Invalid environment variables:");
    console.error(z.treeifyError(result.error));
    process.exit(1);
}



export const env={
    port:result.data.PORT,
    nodeEnv:result.data.NODE_ENV,
    mongodbUri:result.data.MONGODB_URI,
}