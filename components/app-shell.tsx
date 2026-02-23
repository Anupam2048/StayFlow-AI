"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { MobileNav } from "@/components/mobile-nav"

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [role, setRole] = useState<'admin' | 'reception' | 'housekeeping' | 'owner'>('reception')
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const supabase = createClient()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                setIsAuthenticated(true)
                // Fetch profile for role
                const { data: profile } = await supabase
                    .from('users')
                    .select('role')
                    .eq('id', user.id)
                    .single()

                if (profile) {
                    setRole(profile.role as any)
                }
            } else {
                setIsAuthenticated(false)
            }
        }

        checkUser()

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setIsAuthenticated(!!session)
            if (session) {
                checkUser() // Re-fetch role on auth change
            }
        })

        return () => subscription.unsubscribe()
    }, [supabase])

    // Don't show nav on login page
    const showNav = isAuthenticated && !pathname.startsWith('/login') && !pathname.startsWith('/auth')

    return (
        <div className="pb-20"> {/* Add padding for fixed bottom nav */}
            {children}
            {showNav && <MobileNav role={role} />}
        </div>
    )
}
