
import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config"
import { BookOpen, Sparkles, PenLine, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function AllPosts() {

    // Stores all published posts received from Appwrite.
    const [posts, setPosts] = useState([])

    // Tracks API loading state.
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        // Fetch posts only once when the component mounts.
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
        <div className="w-full min-h-screen">

            {/* Page Header */}
            <section className="border-b border-[var(--border)] bg-[var(--surface)]">
                <Container>
                    <div className="py-16 sm:py-20">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                            <Sparkles size={16} />
                            Explore the community
                        </div>

                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

                            <div>
                                <h1 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">
                                    Explore
                                    <span className="text-blue-600 dark:text-blue-400">
                                        {" "}Articles.
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                                    Discover interesting stories, fresh ideas,
                                    and valuable knowledge shared by our
                                    growing community of writers.
                                </p>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
                                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                                    <BookOpen size={23} />
                                </div>

                                <div>
                                    <p className="font-bold text-[var(--foreground)]">
                                        {posts.length} Articles
                                    </p>
                                    <p>Ideas worth exploring</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </Container>
            </section>

            {/* Articles Section */}
            <section className="py-14 sm:py-16">
                <Container>

                    <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                                All Articles
                            </h2>

                            <p className="mt-2 text-sm text-[var(--muted)]">
                                Explore the latest published stories.
                            </p>
                        </div>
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

                        /* Responsive Articles Grid */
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
                                No articles available
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--muted)]">
                                There are no published articles yet.
                                Come back later or start sharing your own story.
                            </p>

                            <Link
                                to="/signup"
                                className="primary-button mt-7"
                            >
                                <PenLine size={18} />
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

export default AllPosts
