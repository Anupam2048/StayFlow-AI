"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, UserCircle, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

type Profile = {
    id: string
    email: string
    full_name: string | null
    role: 'admin' | 'reception' | 'housekeeping' | 'owner'
}

export default function ProfilePage() {
    const [profile, setProfile] = useState<Profile | null>(null)
    const [loading, setLoading] = useState(true)
    const [updating, setUpdating] = useState(false)
    const supabase = createClient()
    const router = useRouter()

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                const { data } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', user.id)
                    .single()

                if (data) setProfile(data as Profile)
            }
            setLoading(false)
        }

        fetchProfile()
    }, [supabase])

    const handleRoleChange = async (newRole: string) => {
        if (!profile) return

        setUpdating(true)
        const { error } = await supabase
            .from('users')
            .update({ role: newRole })
            .eq('id', profile.id)

        if (!error) {
            setProfile({ ...profile, role: newRole as any })
            router.refresh()
            // Force reload to update app shell
            window.location.reload()
        }
        setUpdating(false)
    }

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push('/login')
        router.refresh()
    }

    if (loading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    if (!profile) return null

    return (
        <div className="p-6 max-w-md mx-auto space-y-6">
            <header>
                <h1 className="text-2xl font-bold">My Profile</h1>
                <p className="text-muted-foreground">Manage your account settings.</p>
            </header>

            <Card className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <UserCircle className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg">{profile.full_name || 'Staff Member'}</h2>
                        <p className="text-sm text-muted-foreground">{profile.email}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Current Role (Demo Purposes)</label>
                    <Select
                        value={profile.role}
                        onValueChange={handleRoleChange}
                        disabled={updating}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="reception">Reception (Room Board)</SelectItem>
                            <SelectItem value="housekeeping">Housekeeping (Task List)</SelectItem>
                            <SelectItem value="admin">Admin (Dashboard)</SelectItem>
                            <SelectItem value="owner">Owner (Analytics)</SelectItem>
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                        Switch roles to view different dashboards. The app will reload.
                    </p>
                </div>

                <Button
                    variant="destructive"
                    className="w-full"
                    onClick={handleSignOut}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                </Button>
            </Card>
        </div>
    )
}
