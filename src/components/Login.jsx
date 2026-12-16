
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import { Button, Input, Logo } from './index'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'
import { Mail, Lock, ArrowRight, Eye, EyeOff, BookOpen } from 'lucide-react'

function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { register, handleSubmit } = useForm()
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    // Existing Appwrite login functionality
    const login = async (data) => {
        setError('')

        try {
            const session = await authService.login(data)

            if (session) {
                const userData = await authService.getCurrentUser()

                if (userData) {
                    dispatch(authLogin(userData))
                }

                navigate('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className="w-full">
            <div className="mx-auto w-full max-w-md">

                {/* Login Card */}
                <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl shadow-slate-900/5 sm:p-9">

                    {/* Logo */}
                    <div className="mb-7 flex justify-center">
                        <Logo className="h-20 sm:h-24" />
                    </div>

                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                            <BookOpen size={24} />
                        </div>

                        <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                            Welcome Back!
                        </h2>

                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Sign in to continue your BlogNest journey.
                        </p>
                    </div>

                    {/* Signup Link */}
                    <p className="mb-7 text-center text-sm text-[var(--muted)]">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="font-semibold text-blue-500 transition hover:text-blue-600 hover:underline"
                        >
                            Create Account
                        </Link>
                    </p>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                            {error}
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit(login)} className="space-y-5">

                        <div>
                            <Input
                                label="Email Address"
                                placeholder="Enter your email"
                                type="email"
                                {...register('email', {
                                    required: 'Email is required',
                                    validate: {
                                        matchPatern: (value) =>
                                            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                            'Please enter a valid email address',
                                    },
                                })}
                            />
                        </div>

                        <div>
                            <Input
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                {...register('password', {
                                    required: 'Password is required',
                                })}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="mt-2 flex items-center gap-2 text-xs font-medium text-[var(--muted)] transition hover:text-blue-500"
                            >
                                {showPassword ? (
                                    <>
                                        <EyeOff size={15} />
                                        Hide Password
                                    </>
                                ) : (
                                    <>
                                        <Eye size={15} />
                                        Show Password
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="group w-full justify-center rounded-xl py-3"
                        >
                            Sign In
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Button>

                    </form>

                    {/* Footer Text */}
                    <div className="mt-8 border-t border-[var(--border)] pt-5 text-center">
                        <p className="text-xs text-[var(--muted)]">
                            Your space to write, share and grow.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login
