import dotenv from "dotenv"

dotenv.config({   
  path: "../../.env"
});

export const JWT_SECRET = process.env.JWT_SECRET as string 
export const HTTP_PORT = Number(process.env.HTTP_PORT ?? 3002)
export const WS_PORT = Number(process.env.WS_PORT) ?? 8080
export const REDIS_URL = process.env.REDIS_URL as string 
export const NEXT_PUBLIC_HTTP_URL = process.env.NEXT_PUBLIC_HTTP_URL as string 
export const NEXT_PUBLIC_WS_URL = process.env.NEXT_PUBLIC_WS_URL as string 
export const RATE_LIMIT_WINDOW_SECONDS = Number(process.env.RATE_LIMIT_WINDOW_SECONDS) ?? 60
export const RATE_LIMIT_MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX_REQUESTS) ?? 80