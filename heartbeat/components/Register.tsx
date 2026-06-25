'use client'
import { z } from 'zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import supabase from '@/lib/supabase'
import { signUpSchema } from '@/app/schemas/auth'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Checkbox } from './ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

// İlgi alanları listesi
const INTERESTS_LIST = [
    { id: 'music', label: 'Music', icon: '' },
    { id: 'travel', label: 'Travel', icon: '️' },
    { id: 'coding', label: 'Coding', icon: '' },
    { id: 'cooking', label: 'Cooking', icon: '🍳' },
    { id: 'outdoors', label: 'Outdoors', icon: '🏕️' },
    { id: 'photography', label: 'Photography', icon: '📷' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'reading', label: 'Reading', icon: '📚' },
    { id: 'movies', label: 'Movies', icon: '🎬' },
    { id: 'gaming', label: 'Gaming', icon: '🎮' },
    { id: 'art', label: 'Art', icon: '' },
    { id: 'fitness', label: 'Fitness', icon: '💪' },
]

export default function SignUpForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            interests: [],
            bio: '',
        },
    })

    const selectedInterests = watch('interests') || []
    const [error, setError] = useState("");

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

    const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
        try {
            setLoading(true)

            const { error, data: { user } } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
                options: {
                    data: {
                        full_name: data.full_name,
                        bio: data.bio,
                        interests: data.interests,
                    },
                },
            })
            console.log(data);
            if (error) toast.error(error.message)

            router.push('/login')
        } catch (error: any) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">
                    Create Account
                </CardTitle>
                <CardDescription className="text-center">
                    Join Heartbeat and start finding meaningful connections today.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-2">
                        <Label htmlFor="full_name">Full Name</Label>
                        <Input
                            id="full_name"
                            placeholder="Enter your full name"
                            {...register('full_name')}
                        />
                        {errors.full_name && (
                            <p className="text-sm text-red-500">{errors.full_name.message}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            {...register('email')}
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            {...register('password')}
                        />
                        {errors.password && (
                            <p className="text-sm text-red-500">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio (Optional)</Label>
                        <textarea
                            id="bio"
                            className="w-full min-h-[100px] p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Tell us about yourself..."
                            {...register('bio')}
                        />
                        {errors.bio && (
                            <p className="text-sm text-red-500">{errors.bio.message}</p>
                        )}
                    </div>

                    {/* Interests */}
                    <div className="space-y-2">
                        <Label>Interests (Select all that apply)</Label>
                        <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto p-2 border border-gray-300 rounded-md">
                            {INTERESTS_LIST.map((interest) => (
                                <div
                                    key={interest.id}
                                    className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50"
                                >
                                    <Checkbox
                                        id={`interest-${interest.id}`}
                                        checked={selectedInterests.includes(interest.id)}
                                        onCheckedChange={(checked) =>
                                            handleInterestChange(interest.id, checked as boolean)
                                        }
                                    />
                                    <label
                                        htmlFor={`interest-${interest.id}`}
                                        className="text-sm cursor-pointer flex items-center gap-1"
                                    >
                                        <span>{interest.icon}</span>
                                        <span>{interest.label}</span>
                                    </label>
                                </div>
                            ))}
                        </div>
                        {errors.interests && (
                            <p className="text-sm text-red-500">{errors.interests.message}</p>
                        )}
                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-center space-x-2">

                        <label htmlFor="terms" className="text-sm text-gray-600">
                            I agree to the{' '}
                            <a href="/terms" className="text-red-500 hover:underline">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="/privacy" className="text-red-500 hover:underline">
                                Privacy Policy
                            </a>
                            .
                        </label>
                    </div>


                    {/* Submit Button */}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Account
                    </Button>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                                Or join with
                            </span>
                        </div>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" type="button" disabled={loading}>
                            Google
                        </Button>
                        <Button variant="outline" type="button" disabled={loading}>
                            Apple
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}