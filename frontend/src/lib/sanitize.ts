import sanitizeHtml from "sanitize-html";

export function cleanHtml(html: string): string {
    return sanitizeHtml(html, {
        allowedTags: ["p", "br", "strong", "b", "em", "i", "u", "s", "h2", "h3", "h4",
            "ul", "ol", "li", "blockquote", "a", "hr", "code", "pre", "img"],
        allowedAttributes: {
            a: ["href", "title", "target", "rel"],
            img: ["src", "alt", "width", "height", "loading"],
        },
        allowedSchemes: ["http", "https", "mailto"],
        allowedSchemesByTag: { img: ["http", "https"] },
        transformTags: {
            a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer nofollow", target: "_blank" }),
            img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
        },
    });
}