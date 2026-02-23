import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface PerformanceCardProps {
    rank: number
    name: string
    score: number
    roomsCleaned: number
    avgTime: number
    delays: number
    isTopPerformer?: boolean
}

export function PerformanceCard({
    rank,
    name,
    score,
    roomsCleaned,
    avgTime,
    delays,
    isTopPerformer = false
}: PerformanceCardProps) {

    // Determine card styling based on rank/score
    let variantStyles = ""
    if (isTopPerformer) {
        variantStyles = "bg-black text-white border-none"
    } else if (score >= 80) {
        variantStyles = "bg-success/5 border-success/20"
    } else if (score >= 60) {
        variantStyles = "bg-warning/5 border-warning/20"
    } else {
        variantStyles = "bg-destructive/5 border-destructive/20"
    }

    const rankColor = isTopPerformer ? "text-warning" : (
        rank === 2 ? "text-success" :
            rank === 3 ? "text-warning" : "text-destructive"
    )

    return (
        <Card className={cn("p-5 relative overflow-hidden", variantStyles)}>
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-4">
                    <div className={cn("text-3xl font-black", rankColor)}>
                        {isTopPerformer ? <Trophy className="h-8 w-8 fill-current" /> : rank}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-tight">{name}</h3>
                        {isTopPerformer && <p className="text-xs text-gray-400 font-medium">Top Performer</p>}
                    </div>
                </div>

                <div className="text-right">
                    <div className={cn("text-3xl font-black", isTopPerformer ? "text-white" : rankColor)}>
                        {score}
                    </div>
                    <div className={cn("text-[10px] font-bold uppercase", isTopPerformer ? "text-gray-500" : "text-muted-foreground")}>
                        Score
                    </div>
                </div>
            </div>

            <div className={cn("flex items-center gap-4 text-xs font-medium mt-2", isTopPerformer ? "text-gray-300" : "text-muted-foreground")}>
                <span>{roomsCleaned} rooms</span>
                <span>•</span>
                <span>{avgTime} min avg</span>
                <span>•</span>
                <span className={cn(delays > 0 && !isTopPerformer && "text-destructive font-bold")}>
                    {delays} {delays === 1 ? 'delay' : 'delays'}
                </span>
            </div>

            {delays >= 3 && !isTopPerformer && (
                <Badge variant="destructive" className="mt-3 bg-destructive hover:bg-destructive gap-1.5 py-1">
                    <AlertTriangle className="h-3 w-3" />
                    Needs Attention
                </Badge>
            )}
        </Card>
    )
}
