
import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard } from '../components'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, PenLine, Sparkles } from 'lucide-react'

function Home() {
    // Stores the posts fetched from Appwrite.
    const [posts, setPosts] = useState([])

    // Tracks the loading state to avoid showing the empty message too early.
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch published posts from the existing Appwrite service.
        appwriteService.getPosts()
            .then((response) => {
                if (response) {
                    setPosts(response.documents)
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    return (
        <div className="w-full overflow-hidden">

            {/* Hero Section */}
            <section className="relative border-b border-[var(--border)]">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

                <Container>
                    <div className="relative grid min-h-[520px] items-center gap-12 py-20 lg:grid-cols-2">

                        <div className="max-w-2xl">
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                                <Sparkles size={16} />
                                A space for ideas and stories
                            </div>

                            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
                                Stories that
                                <span className="block text-blue-600 dark:text-blue-400">
                                    inspire.
                                </span>
                                Ideas that matter.
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                                Discover fresh perspectives, explore meaningful
                                stories, and share your knowledge with a
                                community that loves learning.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <Link
                                    to="/all-posts"
                                    className="primary-button"
                                >
                                    Explore Articles
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    to="/signup"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-2.5 font-medium text-[var(--foreground)] transition hover:border-blue-500 hover:text-blue-600"
                                >
                                    <PenLine size={18} />
                                    Start Writing
                                </Link>
                            </div>
                        </div>

                        {/* Decorative editorial visual */}
                        <div className="relative hidden lg:block">
                            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-blue-500/20" />

                            <div className="relative rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl">
                                <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-white">
                                    <BookOpen size={42} strokeWidth={1.5} />

                                    <p className="mt-16 text-sm font-medium uppercase tracking-[0.25em] text-blue-100">
                                        The BlogNest Journal
                                    </p>

                                    <h2 className="mt-4 text-4xl font-bold leading-tight">
                                        Your thoughts.
                                        <br />
                                        Your stories.
                                        <br />
                                        Your world.
                                    </h2>

                                    <div className="mt-10 h-1 w-16 rounded-full bg-white/70" />
                                </div>

                                <div className="flex items-center justify-between px-2 pt-5">
                                    <span className="text-sm font-medium text-[var(--foreground)]">
                                        Ideas worth sharing.
                                    </span>
                                    <span className="text-xs text-[var(--muted)]">
                                        EST. 2026
                                    </span>
                                </div>
                            </div>

                            <div className="absolute -bottom-7 -left-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                                        <PenLine size={22} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[var(--foreground)]">
                                            Create something
                                        </p>
                                        <p className="text-xs text-[var(--muted)]">
                                            Share your perspective
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>

            {/* Latest Articles Section */}
            <section className="py-20">
                <Container>

                    <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                Discover and Learn
                            </div>

                            <h2 className="section-title">
                                Latest Articles
                            </h2>

                            <p className="mt-3 text-[var(--muted)]">
                                Fresh ideas and stories from our community.
                            </p>
                        </div>

                        {posts.length > 0 && (
                            <Link
                                to="/all-posts"
                                className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
                            >
                                View all articles
                                <ArrowRight size={18} />
                            </Link>
                        )}
                    </div>

                    {/* Loading State */}
                    {loading ? (
                        <div className="py-20 text-center">
                            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-600" />
                            <p className="mt-5 text-sm text-[var(--muted)]">
                                Loading articles...
                            </p>
                        </div>
                    ) : posts.length > 0 ? (

                        /* Posts Grid */
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <div key={post.$id} className="min-w-0">
                                    <PostCard {...post} />
                                </div>
                            ))}
                        </div>

                    ) : (

                        /* Empty State */
                        <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                <BookOpen size={30} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-[var(--foreground)]">
                                No articles yet
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--muted)]">
                                Be the first to share your ideas.
                                Your next story could inspire someone.
                            </p>

                            <Link
                                to="/signup"
                                className="primary-button mt-7"
                            >
                                Start Writing
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    )}

                </Container>
            </section>

        </div>
    )
}

export default Home
