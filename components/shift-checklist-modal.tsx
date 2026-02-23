"use client"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface ChecklistItem {
    id: string
    label: string
    statusLabel: string
    isComplete: boolean
}

export function ShiftChecklistModal() {
    const [open, setOpen] = useState(false)

    // Mock data - would come from props/store
    const checklist: ChecklistItem[] = [
        { id: '1', label: 'All checkouts processed', statusLabel: '6 of 6 checkouts completed', isComplete: true },
        { id: '2', label: 'All complaints assigned', statusLabel: '5 complaints assigned to staff', isComplete: true },
        { id: '3', label: 'No cleaning pending', statusLabel: '2 rooms still being cleaned', isComplete: false },
    ]

    const completedCount = checklist.filter(i => i.isComplete).length
    const totalCount = checklist.length
    const progress = (completedCount / totalCount) * 100
    const isReadyToClose = progress === 100

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Lock className="h-4 w-4" />
                    Close Shift
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md p-6 rounded-3xl gap-6">
                <DialogHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                        <DialogTitle className="text-2xl font-extrabold tracking-tight">Close Shift Checklist</DialogTitle>
                        {/* Close button handled by Dialog primitive usually, but custom one here if needed */}
                    </div>
                    <DialogDescription className="text-base font-medium">
                        Complete all items before closing your shift
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium text-muted-foreground">
                            <span>{completedCount} of {totalCount} completed</span>
                            <span className="text-warning font-bold">{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-2 bg-secondary" indicatorClassName="bg-warning" />
                    </div>

                    <div className="space-y-3">
                        {checklist.map((item) => (
                            <div
                                key={item.id}
                                className={cn(
                                    "flex items-center p-3.5 rounded-2xl border-2 gap-3.5",
                                    item.isComplete
                                        ? "bg-success/5 border-success/20"
                                        : "bg-destructive/5 border-destructive/20"
                                )}
                            >
                                {item.isComplete ? (
                                    <CheckCircle2 className="h-6 w-6 text-success shrink-0" />
                                ) : (
                                    <Circle className="h-6 w-6 text-destructive shrink-0" />
                                )}

                                <div>
                                    <div className="font-semibold text-sm">{item.label}</div>
                                    <div className={cn("text-xs font-medium", item.isComplete ? "text-success" : "text-destructive")}>
                                        {item.statusLabel}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Button
                        className="w-full h-14 text-base font-bold bg-muted text-muted-foreground hover:bg-muted"
                        disabled={!isReadyToClose}
                    >
                        {isReadyToClose ? "CONFIRM CLOSE SHIFT" : (
                            <span className="flex items-center gap-2">
                                <Lock className="h-4 w-4" />
                                CLOSE SHIFT
                            </span>
                        )}
                    </Button>

                    {!isReadyToClose && (
                        <p className="text-center text-xs text-muted-foreground">
                            Complete all tasks to enable shift close
                        </p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
