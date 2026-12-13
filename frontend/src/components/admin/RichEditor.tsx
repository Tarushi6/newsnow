"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExt from "@tiptap/extension-image";
import ImageUploadButton from "./ImageUploadButton";

export default function RichEditor({
                                       initial,
                                       onChange,
                                   }: {
    initial: string;
    onChange: (html: string) => void;
}) {
    const editor = useEditor({
        extensions: [StarterKit, ImageExt],
        content: initial,
        immediatelyRender: false,
        shouldRerenderOnTransaction: true,
        editorProps: { attributes: { class: "tiptap min-h-[320px] focus:outline-none" } },
        onUpdate: ({ editor }) => onChange(editor.getHTML()),
    });

    if (!editor) return <div className="h-80 rounded border bg-neutral-100" />;

    const tools = [
        { label: "B", active: editor.isActive("bold"), run: () => editor.chain().focus().toggleBold().run() },
        { label: "I", active: editor.isActive("italic"), run: () => editor.chain().focus().toggleItalic().run() },
        { label: "H2", active: editor.isActive("heading", { level: 2 }), run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
        { label: "H3", active: editor.isActive("heading", { level: 3 }), run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
        { label: "• List", active: editor.isActive("bulletList"), run: () => editor.chain().focus().toggleBulletList().run() },
        { label: "1. List", active: editor.isActive("orderedList"), run: () => editor.chain().focus().toggleOrderedList().run() },
        { label: "Quote", active: editor.isActive("blockquote"), run: () => editor.chain().focus().toggleBlockquote().run() },
        { label: "Undo", active: false, run: () => editor.chain().focus().undo().run() },
        { label: "Redo", active: false, run: () => editor.chain().focus().redo().run() },
    ];

    return (
        <div className="rounded border bg-white">
            <div className="flex flex-wrap items-center gap-1 border-b bg-neutral-50 p-2">
                {tools.map((t) => (
                    <button
                        key={t.label}
                        type="button"
                        onClick={t.run}
                        className={`rounded px-2 py-1 text-sm font-semibold ${
                            t.active ? "bg-neutral-900 text-white" : "hover:bg-neutral-200"
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
                <ImageUploadButton
                    label="Image"
                    buttonClass="rounded px-2 py-1 text-sm font-semibold hover:bg-neutral-200"
                    onUploaded={(url) => {
                        const alt = window.prompt("Describe the image for accessibility and search (alt text):") ?? "";
                        editor.chain().focus().setImage({ src: url, alt }).run();
                    }}
                />
            </div>
            <div className="article-body px-4 py-3 text-lg">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
}