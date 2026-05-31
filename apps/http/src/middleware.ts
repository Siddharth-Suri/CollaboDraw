import { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"
import { JWT_SECRET } from "./config.js"
import { getRedisClient } from "./redis.js"

const RATE_LIMIT_WINDOW_SECONDS = Number(
    process.env.RATE_LIMIT_WINDOW_SECONDS ?? 60
)
const RATE_LIMIT_MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX_REQUESTS ?? 80)

export const roomMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const token = req.cookies["authToken"]
    if (!token) {
        return res.status(403).json({
            msg: "Missing Token , Please log in first ",
        })
    }
    try {
        const response = jwt.verify(token, JWT_SECRET)

        if (!response || typeof response === "string") {
            return res.status(403).json({
                msg: "Invalid credentials , Please try logging in",
            })
        }

        req.userId = response.userId
        console.log("end of middlware 1")
        next()
    } catch (e) {
        return res.status(403).json("Invalid token , Please try relogging in ")
    }
}

export const rateLimiterMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const client = await getRedisClient()
        const ipAddress = req.ip ?? req.socket.remoteAddress ?? "unknown"
        const key = `ratelimit:${ipAddress}`
        const requests = await client.incr(key)

        if (requests === 1) {
            await client.expire(key, RATE_LIMIT_WINDOW_SECONDS)
        }

        if (requests > RATE_LIMIT_MAX_REQUESTS) {
            return res.status(429).json({
                msg: "Too many requests",
            })
        }

        return next()
    } catch (e) {
        console.error("Rate limiter error", e)
        return next()
    }
}

export const rateLimmiterMiddleware = rateLimiterMiddleware
