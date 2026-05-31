import dotenv from "dotenv"
dotenv.config({   
    path: "../../.env"
});
export const JWT_SECRET = process.env.JWT_SECRET as string 
export const HTTP_PORT = Number(process.env.HTTP_PORT ?? 3002)
