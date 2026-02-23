"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

export default function ComplaintsPage() {
    const [rooms, setRooms] = useState<{ id: string, number: string }[]>([])
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const supabase = createClient()

    useEffect(() => {
        // Fetch rooms for dropdown
        const fetchRooms = async () => {
            const { data } = await supabase.from('rooms').select('id, number').order('number')
            if (data) setRooms(data)
        }
        fetchRooms()
    }, [supabase])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.currentTarget)
        const roomId = formData.get('roomId') as string
        const category = formData.get('category') as string
        const priority = formData.get('priority') as string
        const description = formData.get('description') as string

        // @ts-expect-error - Database type definition mismatch for complaints table
        const { error } = await supabase.from('complaints').insert({
            room_id: roomId || null,
            category: category as 'maintenance' | 'cleaning' | 'service',
            priority: priority as 'low' | 'medium' | 'high',
            description,
            status: 'open'
        })

        setLoading(false)

        if (!error) {
            setSuccess(true)
            setTimeout(() => {
                setSuccess(false);
                // Optional: redirect or reset
                (e.target as HTMLFormElement).reset()
            }, 3000)
        }
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center space-y-4">
                <div className="h-20 w-20 bg-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-10 w-10 text-success" />
                </div>
                <h1 className="text-2xl font-bold">Report Submitted</h1>
                <p className="text-muted-foreground">Maintenance team has been notified.</p>
                <Button onClick={() => setSuccess(false)} variant="outline">Report Another</Button>
            </div>
        )
    }

    return (
        <div className="p-4 max-w-md mx-auto min-h-screen">
            <header className="mb-6">
                <h1 className="text-2xl font-black flex items-center gap-2">
                    <AlertCircle className="h-6 w-6 text-destructive" />
                    Report Issue
                </h1>
                <p className="text-sm text-muted-foreground">Log maintenance or cleaning issues.</p>
            </header>

            <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Room (Optional)</label>
                        <Select name="roomId">
                            <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select Room" />
                            </SelectTrigger>
                            <SelectContent>
                                {rooms.map(room => (
                                    <SelectItem key={room.id} value={room.id}>Room {room.number}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <div className="grid grid-cols-3 gap-2">
                            {['maintenance', 'cleaning', 'service'].map((cat) => (
                                <div key={cat}>
                                    <input type="radio" name="category" value={cat} id={cat} className="peer hidden" required defaultChecked={cat === 'maintenance'} />
                                    <label htmlFor={cat} className="block text-center py-3 rounded-lg border-2 border-muted hover:bg-muted peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:font-bold capitalize cursor-pointer transition-all">
                                        {cat}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Priority</label>
                        <Select name="priority" defaultValue="medium">
                            <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select Priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="low">Low - Can wait</SelectItem>
                                <SelectItem value="medium">Medium - Normal</SelectItem>
                                <SelectItem value="high">High - Urgent Action</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea
                            name="description"
                            placeholder="Describe the issue in detail..."
                            className="min-h-[120px] text-base p-4"
                            required
                        />
                    </div>

                    <Button type="submit" className="w-full h-14 text-lg font-bold" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin mr-2" /> : 'SUBMIT REPORT'}
                    </Button>
                </form>
            </Card>
        </div>
    )
}
