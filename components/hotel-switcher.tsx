"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Building2 } from "lucide-react"

export function HotelSwitcher() {
    return (
        <div className="flex items-center gap-2">
            <Select defaultValue="grand-palace">
                <SelectTrigger className="w-[180px] border-none bg-transparent shadow-none p-0 h-auto font-semibold text-primary focus:ring-0">
                    <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-primary" />
                        <SelectValue placeholder="Select Hotel" />
                    </div>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="grand-palace">Grand Palace Hotel</SelectItem>
                    <SelectItem value="sunset-resort">Sunset Resort</SelectItem>
                    <SelectItem value="city-lodge">City Lodge</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
