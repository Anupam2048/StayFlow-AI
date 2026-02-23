"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlayCircle, CheckCircle2, AlertTriangle, Clock, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskCardProps {
    roomNumber: string
    status: 'pending' | 'in_progress' | 'completed'
    priority?: 'low' | 'medium' | 'high'
    assignedTo?: string
    elapsedMinutes?: number
    isDelayed?: boolean
    onStart?: () => void
    onComplete?: () => void
}

export function TaskCard({
    roomNumber,
    status,
    priority = 'medium',
    assignedTo,
    elapsedMinutes = 0,
    isDelayed = false,
    onStart,
    onComplete
}: TaskCardProps) {

    const isHighPriority = priority === 'high'

    return (
        <Card className={cn("p-4 space-y-4 border-l-4",
            isDelayed ? "border-l-escalation bg-red-50/50" :
                status === 'in_progress' ? "border-l-primary bg-blue-50/30" : "border-l-transparent"
        )}>
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant={isHighPriority ? "destructive" : "secondary"} className="text-xs h-5 px-1.5">
                            {roomNumber}
                        </Badge>
                        <h3 className="text-lg font-bold text-foreground">Room {roomNumber}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mt-1">
                        {isHighPriority && <span className="text-destructive font-medium">High Priority</span>}
                        {assignedTo && (
                            <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                Assigned: {assignedTo}
                            </span>
                        )}
                    </div>
                </div>

                {status === 'in_progress' && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary gap-1">
                        <Clock className="h-3 w-3" />
                        {elapsedMinutes} min
                    </Badge>
                )}

                {isDelayed && (
                    <Badge variant="destructive" className="bg-escalation hover:bg-escalation text-white gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        {elapsedMinutes} min
                    </Badge>
                )}
            </div>

            {isDelayed && (
                <div className="bg-escalation/10 text-escalation-foreground text-xs font-medium px-3 py-2 rounded-md flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-escalation" />
                    <span>Escalated to Manager · {elapsedMinutes} min delay</span>
                </div>
            )}

            {status === 'pending' && (
                <Button
                    className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90"
                    onClick={onStart}
                >
                    <PlayCircle className="mr-2 h-5 w-5" />
                    START
                </Button>
            )}

            {status === 'in_progress' && (
                <Button
                    className="w-full h-12 text-base font-semibold bg-success hover:bg-success/90"
                    onClick={onComplete}
                >
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    MARK DONE
                </Button>
            )}

            {assignedTo && (
                <p className="text-[10px] text-muted-foreground text-center">
                    Auto-assigned based on workload
                </p>
            )}
        </Card>
    )
}
