import { MobileNav } from "@/components/mobile-nav"
import { HotelSwitcher } from "@/components/hotel-switcher"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function ReceptionLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-muted/20 pb-20">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-6 shadow-sm">
                <div className="flex-1">
                    <h1 className="text-xl font-bold tracking-tight text-primary">Reception</h1>
                    <p className="text-xs text-muted-foreground font-medium">Room Overview</p>
                </div>
                <HotelSwitcher />
            </header>
            <main className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {children}
            </main>
            <MobileNav role="reception" />
        </div>
    )
}
