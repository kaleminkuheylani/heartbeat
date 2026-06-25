'use client'
import { z } from 'zod'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import supabase from '@/lib/supabase'
import { profileSchema } from '@/app/schemas/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { Loader2 } from 'lucide-react'

const INTERESTS_LIST = [
    { id: 'music', label: 'Music', icon: '🎵' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'coding', label: 'Coding', icon: '' },
    { id: 'cooking', label: 'Cooking', icon: '🍳' },
    { id: 'outdoors', label: 'Outdoors', icon: '🏕️' },
    { id: 'photography', label: 'Photography', icon: '📷' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'reading', label: 'Reading', icon: '📚' },
    { id: 'movies', label: 'Movies', icon: '' },
    { id: 'gaming', label: 'Gaming', icon: '' },
    { id: 'art', label: 'Art', icon: '🎨' },
    { id: 'fitness', label: 'Fitness', icon: '💪' },
]

export default function ProfileForm() {
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState<any>(null)
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            interests: [],
            bio: '',
        },
    })

    const selectedInterests = watch('interests') || []

    const handleInterestChange = (interestId: string, checked: boolean) => {
        if (checked) {
            setValue('interests', [...selectedInterests, interestId], {
                shouldValidate: true,
            })
        } else {
            setValue(
                'interests',
                selectedInterests.filter((id) => id !== interestId),
                { shouldValidate: true }
            )
        }
    }

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)

            if (user) {
                const { data } = await supabase
                    .from('users')
                    .select('*')
                    .eq('user_id', user.id)
                    .single()

                if (data) {
                    reset({
                        display_name: data.display_name || '',
                        bio: data.bio || '',
                        interests: data.interests || [],
                    })
                }
            }
        }

        getUser()
    }, [supabase, reset])

    const onSubmit = async (data: z.infer<typeof profileSchema>) => {
        try {
            setLoading(true)

            const { error } = await supabase
                .from('users')
                .update({
                    display_name: data.display_name,
                    bio: data.bio,
                    interests: data.interests,
                })
                .eq('user_id', user?.id)

            if (error) throw error

            alert('Profile updated successfully!')
        } catch (error) {
            console.error('Update error:', error)
            alert('Failed to update profile')
        } finally {
            setLoading(false)
        }
    }

    if (!user) {
        return <div>Loading...</div>
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Avatar */}
                    <div className="flex items-center space-x-4">
                        <Avatar className="w-20 h-20">
                            <AvatarImage src={user.user_metadata?.avatar_url} />
                            <AvatarFallback>
                                {user.email?.[0].toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <Button type="button" variant="outline" size="sm">
                            Change Photo
                        </Button>
                    </div>

                    {/* Display Name */}
                    <div className="space-y-2">
                        <Label htmlFor="display_name">Display Name</Label>
                        <Input
                            id="display_name"
                            {...register('display_name')}
                        />
                        {errors.display_name && (
                            <p className="text-sm text-red-500">{errors.display_name.message}</p>
                        )}
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <textarea
                            id="bio"
                            className="w-full min-h-[100px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            {...register('bio')}
                        />
                        {errors.bio && (
                            <p className="text-sm text-red-500">{errors.bio.message}</p>
                        )}
                    </div>

                    {/* Interests */}
                    <div className="space-y-2">
                        <Label>Interests</Label>
                        <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto p-2 border border-gray-300 rounded-md">
                            {INTERESTS_LIST.map((interest) => (
                                <div
                                    key={interest.id}
                                    className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50"
                                >
                                    <Checkbox
                                        id={`profile-interest-${interest.id}`}
                                        checked={selectedInterests.includes(interest.id)}
                                        onCheckedChange={(checked) =>
                                            handleInterestChange(interest.id, checked as boolean)
                                        }
                                    />
                                    <label
                                        htmlFor={`profile-interest-${interest.id}`}
                                        className="text-sm cursor-pointer flex items-center gap-1"
                                    >
                                        <span>{interest.icon}</span>
                                        <span>{interest.label}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}