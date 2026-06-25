import { z } from 'zod'

export const signUpSchema = z.object({
    full_name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.email("Lutfeb gecerli bir email adresi girin"),
    password: z.string().min(5, 'Password must be at least 8 characters'),
    bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
    interests: z.array(z.string()).optional(),

})

export const signInSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
})

export const profileSchema = z.object({
    display_name: z.string().min(2, 'Name must be at least 2 characters'),
    bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
    interests: z.array(z.string()).optional(),
})