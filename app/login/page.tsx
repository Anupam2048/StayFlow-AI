"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Loader2, KeyRound } from "lucide-react"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const [isSignUp, setIsSignUp] = useState(false)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccessMsg(null)

        if (isSignUp) {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${location.origin}/api/auth/callback`,
                },
            })
            if (error) {
                setError(error.message)
            } else {
                setSuccessMsg("Account created! You can now sign in (check email if confirmation is enabled).")
                setIsSignUp(false)
            }
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                setError(error.message)
            } else {
                router.refresh()
            }
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <Card className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl">
                <div className="text-center mb-8">
                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <KeyRound className="h-6 w-6 text-primary" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">StayFlow AI</h1>
                    <p className="text-muted-foreground mt-2">
                        {isSignUp ? "Create an account" : "Sign in to your account"}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Email</label>
                        <Input
                            type="email"
                            placeholder="staff@hotel.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-12 text-lg"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Password</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-12 text-lg"
                            required
                        />
                    </div>

                    {error && (
                        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg font-medium text-center">
                            {error}
                        </div>
                    )}

                    {successMsg && (
                        <div className="bg-green-50 text-green-600 text-sm p-3 rounded-lg font-medium text-center">
                            {successMsg}
                        </div>
                    )}

                    <Button type="submit" className="w-full h-14 text-lg font-bold mt-4" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin mr-2" /> : (isSignUp ? 'Create Account' : 'Sign In')}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => {
                            setIsSignUp(!isSignUp)
                            setError(null)
                            setSuccessMsg(null)
                        }}
                        className="text-sm text-primary font-semibold hover:underline"
                    >
                        {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                    </button>
                </div>

                <p className="text-center text-xs text-muted-foreground mt-4">
                    Protected System for Authorized Personnel Only
                </p>
            </Card>
        </div>
    )
}
