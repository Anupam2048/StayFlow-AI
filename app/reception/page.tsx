"use client"

import { useEffect, useState } from "react"
import { RoomCard } from "@/components/room-card"
import { ShiftChecklistModal } from "@/components/shift-checklist-modal"
import { createClient } from "@/lib/supabase/client"
import { Database } from "@/types/database"
import { Loader2 } from "lucide-react"

type Room = Database['public']['Tables']['rooms']['Row']

export default function ReceptionPage() {
    const [rooms, setRooms] = useState<Room[]>([])
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        // Initial fetch
        const fetchRooms = async () => {
            const { data } = await supabase
                .from('rooms')
                .select('*')
                .order('number', { ascending: true })

            if (data) setRooms(data as unknown as Room[])
            setLoading(false)
        }

        fetchRooms()

        // Realtime subscription
        const channel = supabase
            .channel('rooms-channel')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'rooms' },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (payload: any) => {
                    if (payload.eventType === 'UPDATE') {
                        setRooms((current) =>
                            current.map((room) =>
                                room.id === payload.new.id ? { ...room, ...payload.new } as Room : room
                            )
                        )
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase])

    // Computed metrics
    const stats = {
        dirty: rooms.filter(r => r.status === 'dirty').length,
        cleaning: rooms.filter(r => r.status === 'cleaning').length,
        ready: rooms.filter(r => r.status === 'ready').length
    }

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Summary Bar */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border shadow-sm whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-destructive"></span>
                    <span className="font-bold text-sm">{stats.dirty} Dirty</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border shadow-sm whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-warning"></span>
                    <span className="font-bold text-sm">{stats.cleaning} Cleaning</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border shadow-sm whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-success"></span>
                    <span className="font-bold text-sm">{stats.ready} Ready</span>
                </div>

                <div className="ml-auto">
                    <ShiftChecklistModal />
                </div>
            </div>

            {/* Room Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {rooms.map((room) => (
                    <RoomCard
                        key={room.id}
                        roomNumber={room.number}
                        status={room.status as 'dirty' | 'cleaning' | 'ready' | 'occupied'}
                        assignedTo={room.assigned_to ? 'Staff Member' : null} // Placeholder name logic
                        lastUpdated={room.updated_at}
                    />
                ))}
            </div>
        </div>
    )
}
