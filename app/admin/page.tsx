"use client"

import { Card } from "@/components/ui/card"
import { HotelSwitcher } from "@/components/hotel-switcher"
import { Users, BedDouble, AlertCircle, TrendingUp } from "lucide-react"

export default function AdminDashboardPage() {
    return (
        <div className="p-6 max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Operations overview for today.</p>
                </div>
                <div className="flex items-center gap-4">
                    <HotelSwitcher />
                </div>
            </header>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard
                    label="Occupancy"
                    value="85%"
                    trend="+12%"
                    icon={BedDouble}
                    trendUp={true}
                />
                <MetricCard
                    label="Staff Active"
                    value="12/15"
                    trend="Online"
                    icon={Users}
                    trendUp={true}
                />
                <MetricCard
                    label="Avg Clean Time"
                    value="24m"
                    trend="-2m"
                    icon={TrendingUp}
                    trendUp={true}
                />
                <MetricCard
                    label="Open Issues"
                    value="3"
                    trend="Urgent"
                    icon={AlertCircle}
                    trendUp={false}
                    alert={true}
                />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="font-semibold mb-4 text-lg">Shift Updates</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex gap-4 border-b pb-4 last:pb-0 last:border-0">
                                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <Users className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Room 204 marked Ready by Sarah</p>
                                    <p className="text-xs text-muted-foreground">2 mins ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="font-semibold mb-4 text-lg">Pending Complaints</h3>
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="flex gap-4 border-b pb-4 last:pb-0 last:border-0">
                                <div className="h-10 w-10 bg-destructive/10 rounded-full flex items-center justify-center shrink-0">
                                    <AlertCircle className="h-5 w-5 text-destructive" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">AC Leaking in Room 105</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">High Priority</span>
                                        <span className="text-xs text-muted-foreground">1 hr ago</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    )
}

interface MetricCardProps {
    label: string
    value: string
    trend: string
    icon: React.ElementType
    trendUp?: boolean
    alert?: boolean
}

function MetricCard({ label, value, trend, icon: Icon, trendUp, alert }: MetricCardProps) {
    return (
        <Card className="p-6 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm font-medium">{label}</span>
                <Icon className="h-4 w-4" />
            </div>
            <div className="flex items-end justify-between">
                <div className="text-2xl font-bold">{value}</div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full ${alert ? 'bg-destructive text-destructive-foreground' : (trendUp ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground')}`}>
                    {trend}
                </div>
            </div>
        </Card>
    )
}
