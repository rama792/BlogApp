
import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'

function PostCard({ $id, title, featuredImage }) {

    // Generate the image preview URL using the existing Appwrite service.
    const imageUrl = appwriteService.getFilePreview(featuredImage)

    return (
        <Link
            to={`/post/${$id}`}
            className="group block h-full"
        >
            <article className="blog-card flex h-full flex-col overflow-hidden">

                {/* Featured Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--background)]">
                    <img
                        src={imageUrl}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                    {/* Read Article Icon */}
                    <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-slate-900 opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={20} />
                    </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">

                    <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        <BookOpen size={15} />
                        <span>BlogNest Article</span>
                    </div>

                    <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[var(--foreground)] transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 sm:text-xl">
                        {title}
                    </h2>

                    <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-5 mt-6">
                        <span className="text-sm font-medium text-[var(--muted)]">
                            Read article
                        </span>

                        <ArrowUpRight
                            size={18}
                            className="text-[var(--muted)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                        />
                    </div>

                </div>
            </article>
        </Link>
    )
}

export default PostCard
