"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutGrid, ClipboardList, AlertCircle, UserCircle, Trophy, BarChart3, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

export function MobileNav({ role = 'reception' }: { role?: 'admin' | 'reception' | 'housekeeping' | 'owner' }) {
    const pathname = usePathname()

    const navItems = {
        reception: [
            { href: '/reception', label: 'Rooms', icon: LayoutGrid },
            { href: '/tasks', label: 'Tasks', icon: ClipboardList },
            { href: '/complaints', label: 'Issues', icon: AlertCircle },
            { href: '/profile', label: 'Profile', icon: UserCircle },
        ],
        housekeeping: [
            { href: '/tasks', label: 'My Tasks', icon: ClipboardList },
            { href: '/performance', label: 'Scoreboard', icon: Trophy },
            { href: '/profile', label: 'Profile', icon: UserCircle },
        ],
        admin: [
            { href: '/admin', label: 'Dashboard', icon: BarChart3 },
            { href: '/reception', label: 'Rooms', icon: LayoutGrid },
            { href: '/admin/complaints', label: 'Issues', icon: AlertCircle },
            { href: '/profile', label: 'Profile', icon: UserCircle },
        ],
        owner: [
            { href: '/owner', label: 'Owner', icon: BarChart3 },
            { href: '/admin', label: 'Dashboard', icon: LayoutGrid },
            { href: '/profile', label: 'Profile', icon: UserCircle },
            { href: '/admin/settings', label: 'Settings', icon: Settings },
        ]
    }

    const items = navItems[role] || navItems.reception

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t h-16 px-4 z-50 pb-safe">
            <div className="flex justify-around items-center h-full max-w-md mx-auto">
                {items.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 w-16 h-full transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Icon className={cn("h-6 w-6", isActive && "stroke-[2.5px]")} />
                            <span className={cn("text-[10px] font-medium", isActive && "font-semibold")}>
                                {item.label}
                            </span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
