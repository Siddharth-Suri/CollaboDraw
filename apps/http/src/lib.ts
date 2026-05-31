import type { Room, User } from "@prisma/client"
import { prisma } from "@repo/db/client"

export type cookieUser = {
    userId: number
    roomId: number
    roomNameSlug: string
    passcode: string
    verified: boolean
}

export async function checkUserExists({
    username,
    email,
}: {
    username: string
    email: string
}): Promise<User | null> {
    let userExists: User | null = null

    try {
        console.log("User Checking")
        userExists = await prisma.user.findFirst({
            where: {
                OR: [{ username: username }, { email: email }],
            },
        })
    } catch {
        console.log("Failed User already exists")
        throw Error
    }

    return userExists
}
