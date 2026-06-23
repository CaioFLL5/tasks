import { auth } from "@clerk/nextjs/server";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { CheckCheckIcon, TrashIcon } from "lucide-react";
import { ButtonAddtask } from "./_components/button-add-task";
import { prisma } from "@/lib/primsa";
import { redirect } from "next/navigation";
import { deleteTask, toggleTask } from "@/actions/task"

export default async function DashboardPage() {

    const { userId } = await auth()
    if (!userId) {
        return redirect('/login')
    }

    const Tasks = await prisma.task.findMany({
        where: {
            userId,
        }
    })

    return (
        <div className="max-w-xl w-full mx-auto">
            <div className="flex justify-between">
                <h1 className="text-2xl font-bold">Minhas Tasks</h1>
                <ButtonAddtask />
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Título</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Tasks.map((task) => (
                        <TableRow key={task.id}>
                            <TableCell className={task.done ? "line-through opacity-50" : ""}>
                                {task.title}
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex gap-1 justify-end">
                                    <form action={toggleTask.bind(null, task.id)}>
                                        <Button variant="outline" size="icon" type="submit">
                                            <CheckCheckIcon />
                                        </Button>
                                    </form>
                                    <form action={deleteTask.bind(null, task.id)}>
                                        <Button variant="destructive" size="icon" type="submit">
                                            <TrashIcon />
                                        </Button>
                                    </form>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}