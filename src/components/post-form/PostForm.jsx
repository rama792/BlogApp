
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    FileText,
    ImagePlus,
    Settings2,
    Sparkles,
    UploadCloud
} from "lucide-react";

export default function PostForm({ post }) {

    // React Hook Form manages form values and validation.
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        getValues
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();

    // Get the authenticated user from Redux.
    const userData = useSelector((state) => state.auth.userData);

    // Watch the selected image file.
    const selectedImage = watch("image")?.[0];

    // Stores the temporary URL used for image preview.
    const [imagePreview, setImagePreview] = useState(null);

    // Generate a preview whenever the user selects a new image.
    useEffect(() => {
        if (!selectedImage) {
            setImagePreview(null);
            return;
        }

        const previewUrl = URL.createObjectURL(selectedImage);

        setImagePreview(previewUrl);

        // Clean up the temporary URL when the image changes or component unmounts.
        return () => {
            URL.revokeObjectURL(previewUrl);
        };
    }, [selectedImage]);

    // Submit handler supports both creating and updating posts.
    const submit = async (data) => {

        try {

            if (post) {

                // Upload a new image only if the user selected one.
                const file = data.image?.[0]
                    ? await appwriteService.uploadFile(data.image[0])
                    : null;

                if (data.image?.[0] && !file) {
                    alert("Image upload failed. Please try again.");
                    return;
                }

                // Update the existing Appwrite document.
                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : post.featuredImage,
                });

                if (dbPost) {

                    // Delete the old image only after the post update succeeds.
                    if (file && post.featuredImage) {
                        await appwriteService.deleteFile(post.featuredImage);
                    }

                    navigate(`/post/${dbPost.$id}`);
                }

            } else {

                // Upload the featured image for a new article.
                const file = data.image?.[0]
                    ? await appwriteService.uploadFile(data.image[0])
                    : null;

                if (!file) {
                    alert("Please select an image and try again.");
                    return;
                }

                // Create the article with the uploaded image ID.
                const dbPost = await appwriteService.createPost({
                    ...data,
                    featuredImage: file.$id,
                    userId: userData.$id
                });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            }

        } catch (error) {
            console.error("Post submission failed:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    // Converts the article title into a URL-friendly slug.
    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string") {
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        }

        return "";
    }, []);

    // Automatically generate the slug whenever the title changes.
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue(
                    "slug",
                    slugTransform(value.title),
                    { shouldValidate: true }
                );
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)}>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                {/* Main Article Editor */}
                <div className="space-y-7 lg:col-span-2">

                    <div className="flex items-center gap-3 border-b border-[var(--border)] pb-5">
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                            <FileText size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[var(--foreground)]">
                                Article Content
                            </h2>

                            <p className="mt-1 text-sm text-[var(--muted)]">
                                Give your story a title and share your ideas.
                            </p>
                        </div>
                    </div>

                    {/* Article Title */}
                    <div>
                        <Input
                            label="Article Title"
                            placeholder="Enter an interesting title..."
                            className="mb-4"
                            {...register("title", { required: true })}
                        />
                    </div>

                    {/* Article Slug */}
                    <div>
                        <Input
                            label="Article Slug"
                            placeholder="article-url-slug"
                            className="mb-4"
                            {...register("slug", { required: true })}
                            onInput={(e) => {
                                setValue(
                                    "slug",
                                    slugTransform(e.currentTarget.value),
                                    { shouldValidate: true }
                                );
                            }}
                        />

                        <p className="-mt-2 text-xs text-[var(--muted)]">
                            This creates the URL for your article automatically.
                        </p>
                    </div>

                    {/* Rich Text Editor */}
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                            <Sparkles size={17} className="text-blue-500" />
                            Article Body
                        </div>

                        <div className="overflow-hidden rounded-xl">
                            <RTE
                                label="Write your story"
                                name="content"
                                control={control}
                                defaultValue={getValues("content")}
                            />
                        </div>
                    </div>

                </div>

                {/* Publishing Settings Sidebar */}
                <aside className="space-y-6">

                    <div className="flex items-center gap-3 border-b border-[var(--border)] pb-5">
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                            <Settings2 size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[var(--foreground)]">
                                Publishing
                            </h2>

                            <p className="mt-1 text-sm text-[var(--muted)]">
                                Manage article settings.
                            </p>
                        </div>
                    </div>

                    {/* Featured Image Upload */}
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">

                        <div className="mb-4 flex items-center gap-2">
                            <ImagePlus size={19} className="text-blue-500" />

                            <h3 className="font-semibold text-[var(--foreground)]">
                                Featured Image
                            </h3>
                        </div>

                        {/* Image Selection */}
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center transition hover:border-blue-500 hover:bg-blue-500/5">

                            <UploadCloud
                                size={30}
                                className="mb-3 text-blue-500"
                            />

                            <span className="text-sm font-semibold text-[var(--foreground)]">
                                Choose an image
                            </span>

                            <span className="mt-2 text-xs text-[var(--muted)]">
                                PNG, JPG or GIF
                            </span>

                            <input
                                type="file"
                                accept="image/png, image/jpg, image/jpeg, image/gif"
                                className="sr-only"
                                {...register("image", {
                                    required: !post
                                })}
                            />
                        </label>

                        {/* Selected Image Preview */}
                        <div className="mt-5">

                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                {imagePreview
                                    ? "Selected Image Preview"
                                    : "Current Image"}
                            </p>

                            {imagePreview ? (

                                <img
                                    src={imagePreview}
                                    alt="Selected featured image"
                                    className="aspect-video w-full rounded-xl border border-[var(--border)] object-cover"
                                />

                            ) : post ? (

                                <img
                                    src={appwriteService.getFilePreview(post.featuredImage)}
                                    alt={post.title}
                                    className="aspect-video w-full rounded-xl border border-[var(--border)] object-cover"
                                />

                            ) : (

                                <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-[var(--border)] text-sm text-[var(--muted)]">
                                    No image selected
                                </div>

                            )}

                            {/* Display selected image filename */}
                            {selectedImage && (
                                <p className="mt-2 break-all text-xs text-[var(--muted)]">
                                    {selectedImage.name}
                                </p>
                            )}

                        </div>

                    </div>

                    {/* Article Status */}
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">

                        <h3 className="mb-4 font-semibold text-[var(--foreground)]">
                            Visibility Status
                        </h3>

                        <Select
                            options={["active", "inactive"]}
                            label="Publishing Status"
                            className="mb-2"
                            {...register("status", { required: true })}
                        />

                        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
                            Choose whether your article should be active or inactive.
                        </p>

                    </div>

                    {/* Submit Button */}
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">

                        <p className="mb-4 text-sm leading-6 text-[var(--muted)]">
                            {post
                                ? "Review your changes before updating this article."
                                : "Your story is ready? Publish it to BlogNest."
                            }
                        </p>

                        <Button
                            type="submit"
                            bgColor={post ? "bg-green-600" : "bg-blue-600"}
                            className="w-full justify-center rounded-xl py-3 font-semibold"
                        >
                            {post ? "Update Article" : "Publish Article"}
                        </Button>

                    </div>

                </aside>

            </div>

        </form>
    );
}
