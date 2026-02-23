"use client"

import { PerformanceCard } from "@/components/performance-card"
import { Trophy, Star } from "lucide-react"

export default function PerformancePage() {
    // Mock data - in real app, fetch from Supabase aggregation
    const staff = [
        { id: '1', name: "Sarah Connor", score: 98, rooms: 142, avgTime: 22, delays: 0, rank: 1 },
        { id: '2', name: "John Wick", score: 92, rooms: 138, avgTime: 24, delays: 1, rank: 2 },
        { id: '3', name: "Ellen Ripley", score: 85, rooms: 120, avgTime: 28, delays: 2, rank: 3 },
        { id: '4', name: "James Bond", score: 72, rooms: 95, avgTime: 35, delays: 4, rank: 4 },
    ]

    return (
        <div className="p-4 md:p-6 pb-24 max-w-md mx-auto space-y-6 min-h-screen bg-slate-50">
            <header className="text-center py-6 bg-gradient-to-b from-primary/10 to-transparent -mx-4 -mt-4 mb-2">
                <div className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full mb-3">
                    <Trophy className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-black text-primary">Team Scoreboard</h1>
                <p className="text-muted-foreground font-medium">Weekly Performance Rankings</p>
            </header>

            <div className="space-y-4">
                {staff.map((member) => (
                    <PerformanceCard
                        key={member.id}
                        rank={member.rank}
                        name={member.name}
                        score={member.score}
                        roomsCleaned={member.rooms}
                        avgTime={member.avgTime}
                        delays={member.delays}
                        isTopPerformer={member.rank === 1}
                    />
                ))}
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm text-center">
                <div className="flex justify-center mb-2">
                    <Star className="h-6 w-6 text-warning fill-current" />
                </div>
                <h3 className="font-bold">How to earn points?</h3>
                <p className="text-xs text-muted-foreground mt-1">
                    +10pts per room clean<br />
                    +5pts for under 25 mins<br />
                    -15pts for delay &gt; 45 mins
                </p>
            </div>
        </div>
    )
}
