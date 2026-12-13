export default function LegalPage({
                                      title,
                                      updated,
                                      children,
                                  }: {
    title: string;
    updated?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="mx-auto max-w-3xl px-4 py-8">
            <h1 className="mb-2 border-b-2 border-red-600 pb-2 text-3xl font-extrabold">{title}</h1>
            {updated && <p className="mb-6 text-sm text-neutral-500">Last updated: {updated}</p>}
            <div className="article-body leading-relaxed">{children}</div>
        </div>
    );
}