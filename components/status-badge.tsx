import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle, Clock, AlertCircle, XCircle, PlayCircle, Loader2 } from "lucide-react"

type StatusType =
    | 'dirty' | 'cleaning' | 'ready' | 'occupied' // Room
    | 'pending' | 'in_progress' | 'completed' // Task
    | 'open' | 'assigned' | 'resolved' // Complaint
    | 'low' | 'medium' | 'high' // Priority
    | 'delayed' // Special task state

interface StatusBadgeProps {
    status: string
    className?: string
    showIcon?: boolean
}

export function StatusBadge({ status, className, showIcon = true }: StatusBadgeProps) {
    const normalizedStatus = status.toLowerCase() as StatusType

    const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
        // Room Statuses
        dirty: { label: 'Dirty', color: 'bg-destructive text-destructive-foreground hover:bg-destructive/90', icon: XCircle },
        cleaning: { label: 'Cleaning', color: 'bg-warning text-warning-foreground hover:bg-warning/90', icon: Loader2 },
        ready: { label: 'Ready', color: 'bg-success text-success-foreground hover:bg-success/90', icon: CheckCircle2 },
        occupied: { label: 'Occupied', color: 'bg-primary text-primary-foreground hover:bg-primary/90', icon: Circle },

        // Task Statuses
        pending: { label: 'Pending', color: 'bg-destructive/10 text-destructive hover:bg-destructive/20', icon: Clock },
        in_progress: { label: 'In Progress', color: 'bg-primary/10 text-primary hover:bg-primary/20', icon: PlayCircle },
        completed: { label: 'Done', color: 'bg-success/10 text-success hover:bg-success/20', icon: CheckCircle2 },

        // Complaint Statuses
        open: { label: 'Open', color: 'bg-destructive/10 text-destructive hover:bg-destructive/20', icon: AlertCircle },
        assigned: { label: 'Assigned', color: 'bg-warning/10 text-warning hover:bg-warning/20', icon: Clock },
        resolved: { label: 'Resolved', color: 'bg-success/10 text-success hover:bg-success/20', icon: CheckCircle2 },

        // Priority
        low: { label: 'Low', color: 'bg-slate-100 text-slate-800', icon: Circle },
        medium: { label: 'Medium', color: 'bg-warning/10 text-warning', icon: AlertCircle },
        high: { label: 'High', color: 'bg-destructive/10 text-destructive', icon: AlertCircle },

        // Special
        delayed: { label: 'Delayed', color: 'bg-escalation text-escalation-foreground', icon: AlertCircle },
    }

    const config: { label: string; color: string; icon: React.ElementType } = statusConfig[normalizedStatus] || { label: status, color: 'bg-slate-100 text-slate-800', icon: Circle }
    const Icon = config.icon

    return (
        <Badge variant="secondary" className={cn("gap-1.5 py-1 px-2.5 font-medium border-0", config.color, className)}>
            {showIcon && <Icon className="h-3.5 w-3.5" />}
            {config.label}
        </Badge>
    )
}
