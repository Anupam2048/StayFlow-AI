import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { User } from "lucide-react"
import { format } from "date-fns"

interface RoomCardProps {
    roomNumber: string
    status: 'dirty' | 'cleaning' | 'ready' | 'occupied'
    assignedTo?: string | null
    lastUpdated?: string
    onClick?: () => void
}

export function RoomCard({ roomNumber, status, assignedTo, lastUpdated, onClick }: RoomCardProps) {
    const statusStyles = {
        dirty: {
            bg: "bg-destructive",
            text: "text-destructive-foreground",
            label: "Dirty",
            subtext: "text-destructive-foreground/80"
        },
        cleaning: {
            bg: "bg-warning",
            text: "text-warning-foreground",
            label: "Cleaning",
            subtext: "text-warning-foreground/80"
        },
        ready: {
            bg: "bg-success",
            text: "text-success-foreground",
            label: "Ready",
            subtext: "text-success-foreground/80"
        },
        occupied: {
            bg: "bg-primary",
            text: "text-primary-foreground",
            label: "Occupied",
            subtext: "text-primary-foreground/80"
        }
    }

    const style = statusStyles[status]

    return (
        <Card
            onClick={onClick}
            className={cn(
                "relative p-4 flex flex-col justify-between h-[160px] cursor-pointer transition-all active:scale-95 border-none shadow-sm hover:shadow-md",
                style.bg,
                style.text
            )}
        >
            <div>
                <h3 className="text-4xl font-black tracking-tight">{roomNumber}</h3>
                <p className={cn("text-sm font-medium mt-1 opacity-90")}>{style.label}</p>
            </div>

            <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium opacity-90">
                    {lastUpdated && (
                        <span>{format(new Date(lastUpdated), 'h:mm a')}</span>
                    )}
                </div>

                {assignedTo && (status === 'dirty' || status === 'cleaning') && (
                    <div className="flex items-center gap-1.5 text-xs font-medium bg-black/10 rounded-full px-2 py-1 w-fit mt-2">
                        <User className="h-3 w-3" />
                        <span>Assigned: {assignedTo}</span>
                    </div>
                )}
            </div>
        </Card>
    )
}
