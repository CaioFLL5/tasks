"use server"
import {auth} from "@clerk/nextjs/server"
import { prisma } from "@/lib/primsa"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"


export async function addTask(title: string){
    const {userId} = await auth()

    if (!userId){
        return redirect('/login')
    }
    await prisma.task.create({
        data:{
            title,
            userId,
        }
    })
    revalidatePath("/dashboard")
}

export async function deleteTask(id: string) {
    const { userId } = await auth()

    if (!userId) {
        return redirect("/login")
    }

    await prisma.task.delete({
        where: {
            id,
            userId,
        },
    })

    revalidatePath("/dashboard")
}
export async function toggleTask(id: string) {
    const { userId } = await auth()

    if (!userId) {
        return redirect("/login")
    }

    const task = await prisma.task.findFirst({
        where: {
            id,
            userId,
        },
    })

    if (!task) return

    await prisma.task.update({
        where: {
            id,
        },
        data: {
            done: !task.done,
        },
    })

    revalidatePath("/dashboard")
}