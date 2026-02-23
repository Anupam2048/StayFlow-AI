export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            rooms: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    number: string
                    status: 'dirty' | 'cleaning' | 'ready' | 'occupied'
                    assigned_to: string | null
                    last_cleaned: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    number: string
                    status?: 'dirty' | 'cleaning' | 'ready' | 'occupied'
                    assigned_to?: string | null
                    last_cleaned?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    number?: string
                    status?: 'dirty' | 'cleaning' | 'ready' | 'occupied'
                    assigned_to?: string | null
                    last_cleaned?: string | null
                }
            }
            tasks: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    room_id: string
                    assigned_to: string
                    status: 'pending' | 'in_progress' | 'completed'
                    priority: 'low' | 'medium' | 'high'
                    start_time: string | null
                    end_time: string | null
                    is_delayed: boolean
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    room_id: string
                    assigned_to: string
                    status?: 'pending' | 'in_progress' | 'completed'
                    priority?: 'low' | 'medium' | 'high'
                    start_time?: string | null
                    end_time?: string | null
                    is_delayed?: boolean
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    room_id?: string
                    assigned_to?: string
                    status?: 'pending' | 'in_progress' | 'completed'
                    priority?: 'low' | 'medium' | 'high'
                    start_time?: string | null
                    end_time?: string | null
                    is_delayed?: boolean
                }
            }
            complaints: {
                Row: {
                    id: string
                    created_at: string
                    updated_at: string
                    room_id: string | null
                    description: string
                    category: 'maintenance' | 'cleaning' | 'service'
                    priority: 'low' | 'medium' | 'high'
                    status: 'open' | 'assigned' | 'resolved'
                    assigned_to: string | null
                }
                Insert: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    room_id?: string | null
                    description: string
                    category: 'maintenance' | 'cleaning' | 'service'
                    priority?: 'low' | 'medium' | 'high'
                    status?: 'open' | 'assigned' | 'resolved'
                    assigned_to?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    updated_at?: string
                    room_id?: string | null
                    description?: string
                    category?: 'maintenance' | 'cleaning' | 'service'
                    priority?: 'low' | 'medium' | 'high'
                    status?: 'open' | 'assigned' | 'resolved'
                    assigned_to?: string | null
                }
            }
            users: {
                Row: {
                    id: string
                    created_at: string
                    email: string
                    full_name: string | null
                    role: 'admin' | 'reception' | 'housekeeping' | 'owner'
                    avatar_url: string | null
                }
                Insert: {
                    id: string
                    created_at?: string
                    email: string
                    full_name?: string | null
                    role?: 'admin' | 'reception' | 'housekeeping' | 'owner'
                    avatar_url?: string | null
                }
                Update: {
                    id?: string
                    created_at?: string
                    email?: string
                    full_name?: string | null
                    role?: 'admin' | 'reception' | 'housekeeping' | 'owner'
                    avatar_url?: string | null
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}
