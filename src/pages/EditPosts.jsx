
import React, { useEffect, useState } from 'react'
import { Container, PostForm } from '../components'
import appwriteService from "../appwrite/config"
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Edit3, FileText, Sparkles } from 'lucide-react'

function EditPost() {

    // Stores the existing post that needs to be edited.
    const [post, setPost] = useState(null)

    // Tracks whether the post data is being fetched.
    const [loading, setLoading] = useState(true)

    // Gets the post ID from the URL.
    const { slug } = useParams()

    const navigate = useNavigate()

    useEffect(() => {

        // Fetch the existing post using its ID.
        if (slug) {
            appwriteService.getPost(slug)
                .then((response) => {
                    if (response) {
                        setPost(response)
                    } else {
                        navigate('/')
                    }
                })
                .finally(() => {
                    setLoading(false)
                })
        } else {
            navigate('/')
            setLoading(false)
        }

    }, [slug, navigate])

    // Show loading UI while fetching the existing post.
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-600" />
                    <p className="mt-4 text-sm text-[var(--muted)]">
                        Loading your article...
                    </p>
                </div>
            </div>
        )
    }

    if (!post) return null

    return (
        <div className="min-h-screen w-full py-10 sm:py-14">

            <Container>

                {/* Page Header */}
                <div className="mx-auto mb-10 max-w-4xl">

                    <Link
                        to="/all-posts"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-blue-600 dark:hover:text-blue-400"
                    >
                        <ArrowLeft size={17} />
                        Back to articles
                    </Link>

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                        <Sparkles size={16} />
                        Manage your content
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="hidden rounded-2xl bg-blue-500/10 p-4 text-blue-600 dark:text-blue-400 sm:block">
                            <Edit3 size={30} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
                                Edit Article
                            </h1>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                                Refine your thoughts, update your content,
                                and make your story even better.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Existing Post Form */}
                <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-8 lg:p-10">

                    <div className="mb-8 flex items-center gap-3 border-b border-[var(--border)] pb-6">
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                            <FileText size={21} />
                        </div>

                        <div>
                            <h2 className="font-bold text-[var(--foreground)]">
                                Article Details
                            </h2>

                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Update your existing article below.
                            </p>
                        </div>
                    </div>

                    <PostForm post={post} />

                </div>

            </Container>
        </div>
    )
}

export default EditPost
