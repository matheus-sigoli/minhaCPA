import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// react-markdown não renderiza HTML bruto (sem rehype-raw): conteúdo de admin não vira XSS.
export function Markdown({ children }: { children: string }) {
  return (
    <div className="lesson">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          a: ({ href, children }) => {
            const safe = typeof href === "string" && /^(https?:\/\/|\/)/.test(href) ? href : undefined;
            const external = safe?.startsWith("http");
            return (
              <a href={safe} {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}>
                {children}
              </a>
            );
          },
          img: () => null,
          h2: ({ children }) => {
            const text = String(Array.isArray(children) ? children.join("") : children ?? "");
            return <h2 className={/^na prova$/i.test(text.trim()) ? "na-prova" : undefined}>{children}</h2>;
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
