'use client'
import { z } from "zod";
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import supabase from '@/lib/supabase'
import { signInSchema } from '@/app/schemas/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Heart } from 'lucide-react'
import Link from 'next/link'

export default function SignInForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(signInSchema),
    })

    const onSubmit = async (data: z.Infer<typeof signInSchema>) => {
        try {
            setLoading(true)

            const { error } = await supabase.auth.signInWithPassword({
                email: data.email,
                password: data.password,
            })

            if (error) throw error

            router.push('/profile')
            router.refresh()
        } catch (error) {
            console.error('Sign in error:', error)
            alert('Invalid email or password')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1 text-center">
                <Heart className="w-12 h-12 mx-auto text-red-500" />
                <CardTitle className="text-2xl font-bold">Heartbeat</CardTitle>
                <CardDescription>
                    Welcome back! Please enter your details.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                        <div className="flex justify-between items-center">
                            <Label htmlFor="password">Password</Label>
                            <Link href="/forgot-password" className="text-sm text-red-500 hover:underline">
                                Forgot Password?
                            </Link>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            {...register('password')}
                        />
                        {errors.password && (
                            <p className="text-sm text-red-500">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Sign In
                    </Button>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" type="button" disabled={loading}>
                            Google
                        </Button>
                        <Button variant="outline" type="button" disabled={loading}>
                            Facebook
                        </Button>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600">
                        New to Heartbeat?{' '}
                        <Link href="/register" className="text-red-500 hover:underline font-medium">
                            Create an account
                        </Link>
                    </p>
                </form>
            </CardContent>
        </Card>
    )
}