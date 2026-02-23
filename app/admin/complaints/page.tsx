"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Database } from "@/types/database"
import { StatusBadge } from "@/components/status-badge"
import { Card } from "@/components/ui/card"
import { Loader2, Kanban } from "lucide-react"

type Complaint = Database['public']['Tables']['complaints']['Row'] & {
    rooms: { number: string } | null
}

export default function AdminComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([])
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        const fetchComplaints = async () => {
            const { data } = await supabase
                .from('complaints')
                .select('*, rooms(number)')
                .order('created_at', { ascending: false })

            if (data) setComplaints(data as unknown as Complaint[])
            setLoading(false)
        }

        fetchComplaints()

        // Subscribe to changes
        const channel = supabase.channel('complaints-realtime')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'complaints' }, fetchComplaints)
            .subscribe()

        return () => { supabase.removeChannel(channel) }
    }, [supabase])

    if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>

    const columns = {
        open: complaints.filter(c => c.status === 'open'),
        assigned: complaints.filter(c => c.status === 'assigned'),
        resolved: complaints.filter(c => c.status === 'resolved')
    }

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <header className="flex items-center gap-2 mb-6">
                <Kanban className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold">Complaint Tracker</h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Open Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-muted-foreground flex items-center justify-between">
                        Open <span className="bg-destructive/10 text-destructive text-xs px-2 py-0.5 rounded-full">{columns.open.length}</span>
                    </h2>
                    {columns.open.map(c => (
                        <ComplaintCard key={c.id} complaint={c} />
                    ))}
                </div>

                {/* Assigned Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-muted-foreground flex items-center justify-between">
                        Assigned <span className="bg-warning/10 text-warning text-xs px-2 py-0.5 rounded-full">{columns.assigned.length}</span>
                    </h2>
                    {columns.assigned.map(c => (
                        <ComplaintCard key={c.id} complaint={c} />
                    ))}
                </div>

                {/* Resolved Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-muted-foreground flex items-center justify-between">
                        Resolved <span className="bg-success/10 text-success text-xs px-2 py-0.5 rounded-full">{columns.resolved.length}</span>
                    </h2>
                    {columns.resolved.map(c => (
                        <ComplaintCard key={c.id} complaint={c} />
                    ))}
                </div>
            </div>
        </div>
    )
}

function ComplaintCard({ complaint }: { complaint: Complaint }) {
    return (
        <Card className="p-4 border-l-4 border-l-primary space-y-2 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex justify-between items-start">
                <span className="font-bold text-lg">Room {complaint.rooms?.number || 'N/A'}</span>
                <StatusBadge status={complaint.priority} showIcon={false} className="text-[10px] uppercase" />
            </div>
            <p className="text-sm font-medium">{complaint.description}</p>
            <div className="flex justify-between items-center text-xs text-muted-foreground pt-2">
                <span className="capitalize bg-muted px-2 py-0.5 rounded">{complaint.category}</span>
                <span>{new Date(complaint.created_at).toLocaleDateString()}</span>
            </div>
        </Card>
    )
}
