
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import {
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    Edit3,
    Trash2
} from "lucide-react";

export default function Post() {

    // Stores the currently selected article.
    const [post, setPost] = useState(null);

    // Tracks loading and deleting states for better user feedback.
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    // Gets the slug from the URL, e.g. /post/my-first-blog.
    const { slug } = useParams();

    const navigate = useNavigate();

    // Gets logged-in user information from the Redux store.
    const userData = useSelector((state) => state.auth.userData);

    // Only the user who created the post can edit or delete it.
    const isAuthor = post && userData
        ? post.userId === userData.$id
        : false;

    useEffect(() => {

        // Fetch the selected article from Appwrite.
        if (slug) {
            appwriteService.getPost(slug)
                .then((response) => {
                    if (response) {
                        setPost(response);
                    } else {
                        navigate("/");
                    }
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            navigate("/");
            setLoading(false);
        }

    }, [slug, navigate]);

    // Deletes the article and its associated featured image.
    const deletePost = async () => {

        if (!post || deleting) return;

        try {
            setDeleting(true);

            const status = await appwriteService.deletePost(post.$id);

            if (status) {
                await appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }

        } finally {
            setDeleting(false);
        }
    };

    // Show a loading message while the article is being fetched.
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-600" />
                    <p className="mt-4 text-sm text-[var(--muted)]">
                        Loading article...
                    </p>
                </div>
            </div>
        );
    }

    if (!post) return null;

    return (
        <div className="min-h-screen w-full pb-20">

            {/* Article Hero Section */}
            <section className="border-b border-[var(--border)] bg-[var(--surface)]">
                <Container>
                    <div className="py-8 sm:py-12">

                        {/* Back Navigation */}
                        <Link
                            to="/all-posts"
                            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition hover:text-blue-600 dark:hover:text-blue-400"
                        >
                            <ArrowLeft size={17} />
                            Back to articles
                        </Link>

                        <div className="mx-auto max-w-4xl">

                            {/* Article Label */}
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                                <BookOpen size={16} />
                                BlogNest Journal
                            </div>

                            {/* Article Title */}
                            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl lg:text-6xl">
                                {post.title}
                            </h1>

                            {/* Article Information */}
                            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--muted)]">

                                {post.$createdAt && (
                                    <div className="flex items-center gap-2">
                                        <CalendarDays size={17} />
                                        <span>
                                            {new Date(post.$createdAt).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric"
                                                }
                                            )}
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-center gap-2">
                                    <BookOpen size={17} />
                                    <span>BlogNest Article</span>
                                </div>

                            </div>

                            {/* Author Actions */}
                            {isAuthor && (
                                <div className="mt-8 flex flex-wrap gap-3">

                                    <Link
                                        to={`/edit-post/${post.$id}`}
                                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        <Edit3 size={17} />
                                        Edit Article
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={deletePost}
                                        disabled={deleting}
                                        className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-5 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <Trash2 size={17} />
                                        {deleting ? "Deleting..." : "Delete Article"}
                                    </button>

                                </div>
                            )}

                        </div>
                    </div>
                </Container>
            </section>

            {/* Featured Image */}
            <Container>
                <div className="mx-auto -mt-0 max-w-5xl py-10 sm:py-14">
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl sm:rounded-3xl">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="max-h-[600px] w-full object-cover"
                        />
                    </div>
                </div>

                {/* Article Content */}
                <article className="mx-auto max-w-3xl">

                    <div className="mb-8 flex items-center gap-3 border-b border-[var(--border)] pb-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                            <BookOpen size={21} />
                        </div>

                        <div>
                            <p className="font-semibold text-[var(--foreground)]">
                                From the BlogNest Journal
                            </p>
                            <p className="text-xs text-[var(--muted)]">
                                Ideas worth sharing.
                            </p>
                        </div>
                    </div>

                    {/* html-react-parser converts stored HTML into React elements. */}
                    <div className="article-content">
                        {parse(post.content)}
                    </div>

                    {/* Article Footer */}
                    <div className="mt-16 border-t border-[var(--border)] pt-8">
                        <Link
                            to="/all-posts"
                            className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
                        >
                            Explore more articles
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                </article>
            </Container>
        </div>
    );
}
