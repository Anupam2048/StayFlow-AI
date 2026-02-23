"use client"

import { Card } from "@/components/ui/card"
import { HotelSwitcher } from "@/components/hotel-switcher"
import { TrendingUp, TrendingDown, DollarSign, Clock, AlertTriangle, Users } from "lucide-react"

export default function OwnerDashboardPage() {
    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            <header className="bg-white border-b px-6 py-4 sticky top-0 z-30 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-slate-900">Owner Insights</h1>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <HotelSwitcher />
                    </div>
                </div>
                <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    JD
                </div>
            </header>

            <main className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {/* Section 1: Today's Snapshot */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Today&apos;s Pulse</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <SnapshotCard label="Occupancy" value="82%" subtext="+4% vs last week" icon={Users} color="text-primary" />
                        <SnapshotCard label="RevPAR" value="$142" subtext="On target" icon={DollarSign} color="text-success" />
                        <SnapshotCard label="Avg Clean" value="28m" subtext="2m slower than avg" icon={Clock} color="text-warning" />
                    </div>
                </section>

                {/* Section 2: Weekly Insights (Revenue Impact) */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Weekly Impact</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <Card className="p-6 bg-white border-none shadow-sm space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium">Time Lost to Delays</p>
                                    <h3 className="text-3xl font-black text-slate-900 mt-1">4.5 Hours</h3>
                                </div>
                                <div className="p-3 bg-destructive/10 rounded-xl">
                                    <Clock className="h-6 w-6 text-destructive" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-destructive font-medium bg-destructive/5 p-2 rounded-lg">
                                <TrendingDown className="h-4 w-4" />
                                <span>Cost Impact: ~$120 in OT</span>
                            </div>
                        </Card>

                        <Card className="p-6 bg-white border-none shadow-sm space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground font-medium">Revenue at Risk</p>
                                    <h3 className="text-3xl font-black text-slate-900 mt-1">$850</h3>
                                </div>
                                <div className="p-3 bg-warning/10 rounded-xl">
                                    <AlertTriangle className="h-6 w-6 text-warning" />
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Due to 3 rooms Out of Order (Maintenance)
                            </p>
                        </Card>
                    </div>
                </section>

                {/* Section 3: Staff Efficiency */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Staff Efficiency</h2>
                    <Card className="overflow-hidden border-none shadow-sm">
                        <div className="grid grid-cols-3 text-center divide-x bg-white p-4">
                            <div>
                                <div className="text-2xl font-bold">94%</div>
                                <div className="text-[10px] text-muted-foreground uppercase font-bold">On-Time</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">4.8</div>
                                <div className="text-[10px] text-muted-foreground uppercase font-bold">Avg Rating</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">12</div>
                                <div className="text-[10px] text-muted-foreground uppercase font-bold">Issues</div>
                            </div>
                        </div>
                    </Card>
                </section>
            </main>
        </div>
    )
}

interface SnapshotCardProps {
    label: string
    value: string
    subtext: string
    icon: React.ElementType
    color: string
}

function SnapshotCard({ label, value, subtext, icon: Icon, color }: SnapshotCardProps) {
    return (
        <Card className="p-4 border-none shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
            <div className={`absolute top-0 right-0 p-3 opacity-10 ${color}`}>
                <Icon className="h-16 w-16" />
            </div>
            <div>
                <p className="text-xs font-bold text-muted-foreground uppercase">{label}</p>
                <h3 className={`text-2xl font-black mt-1 ${color}`}>{value}</h3>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <TrendingUp className="h-3 w-3" />
                {subtext}
            </div>
        </Card>
    )
}
