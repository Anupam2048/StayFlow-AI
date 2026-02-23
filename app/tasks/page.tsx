"use client"

import { useEffect, useState } from "react"
import { TaskCard } from "@/components/task-card"
import { createClient } from "@/lib/supabase/client"
import { Database } from "@/types/database"
import { Loader2, ClipboardList } from "lucide-react"

type Task = Database['public']['Tables']['tasks']['Row'] & {
    rooms: { number: string } | null
}

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(true)
    const [now, setNow] = useState(new Date())
    const supabase = createClient()

    useEffect(() => {
        const fetchTasks = async () => {
            const { data } = await supabase
                .from('tasks')
                .select('*, rooms(number)')
                .order('priority', { ascending: false }) // High priority first
                .order('created_at', { ascending: true }) // Oldest first

            if (data) setTasks(data as unknown as Task[])
            setLoading(false)
        }

        fetchTasks()

        // Realtime tasks subscription
        const channel = supabase
            .channel('tasks-channel')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'tasks' },
                () => fetchTasks() // Refetch to get room relation easily
            )
            .subscribe()

        // Update timer every minute
        const interval = setInterval(() => {
            setNow(new Date())
        }, 60000)

        return () => {
            supabase.removeChannel(channel)
            clearInterval(interval)
        }
    }, [supabase])

    const handleStartTask = async (taskId: string) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase.from('tasks') as any)
            .update({
                status: 'in_progress',
                start_time: new Date().toISOString()
            })
            .eq('id', taskId)

        // Optimistic update
        setTasks(current => current.map(t =>
            t.id === taskId ? { ...t, status: 'in_progress', start_time: new Date().toISOString() } : t
        ))
    }

    const handleCompleteTask = async (taskId: string, roomId: string) => {
        // Optimistic update
        setTasks(current => current.filter(t => t.id !== taskId))

        // 1. Mark task as completed
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase.from('tasks') as any)
            .update({
                status: 'completed',
                completed_at: new Date().toISOString()
            })
            .eq('id', taskId)

        // 2. Set room to ready
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase.from('rooms') as any)
            .update({ status: 'ready' })
            .eq('id', roomId)
    }

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    const pendingTasks = tasks.filter(t => t.status !== 'completed')

    return (
        <div className="p-4 md:p-6 pb-24 max-w-md mx-auto space-y-6 bg-muted/20 min-h-screen">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                        <ClipboardList className="h-6 w-6 text-primary" />
                        My Tasks
                    </h1>
                    <p className="text-sm text-muted-foreground font-medium">
                        {pendingTasks.length} tasks remaining today
                    </p>
                </div>
            </header>

            <div className="space-y-4">
                {pendingTasks.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>All caught up! No pending tasks.</p>
                    </div>
                ) : (
                    pendingTasks.map((task) => {
                        const elapsedMinutes = task.start_time
                            ? Math.floor((now.getTime() - new Date(task.start_time).getTime()) / 60000)
                            : 0

                        return (
                            <TaskCard
                                key={task.id}
                                roomNumber={task.rooms?.number || 'Unknown'}
                                status={task.status as 'pending' | 'in_progress' | 'completed'}
                                priority={task.priority as 'low' | 'medium' | 'high'}
                                isDelayed={elapsedMinutes > 30} // Simple delay logic > 30 mins
                                elapsedMinutes={elapsedMinutes}
                                onStart={() => handleStartTask(task.id)}
                                onComplete={() => handleCompleteTask(task.id, task.room_id)}
                            />
                        )
                    })
                )}
            </div>
        </div>
    )
}
