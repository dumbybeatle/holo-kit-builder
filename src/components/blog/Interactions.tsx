import { useEffect, useState } from "react";
import {
  addComment,
  fetchComments,
  fetchLikes,
  getVisitorId,
  toggleLike,
  type BlogComment,
} from "@/lib/blog-social";
import { toast } from "sonner";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "acum";
  if (m < 60) return `acum ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `acum ${h} h`;
  const d = Math.round(h / 24);
  if (d < 30) return `acum ${d} zile`;
  return new Date(iso).toLocaleDateString("ro-RO");
}

export function LikeButton({ slug }: { slug: string }) {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchLikes(slug, getVisitorId())
      .then((r) => {
        if (alive) {
          setCount(r.count);
          setLiked(r.liked);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [slug]);

  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const r = await toggleLike(slug, getVisitorId());
      setLiked(r.liked);
      setCount(r.count);
    } catch {
      toast.error("Nu am putut înregistra reacția. Încearcă din nou.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      aria-pressed={liked}
      className={`hard-card-sm inline-flex items-center gap-2 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 disabled:opacity-60 ${
        liked
          ? "bg-[color:var(--pop-red)] text-[color:var(--paper)]"
          : "bg-[color:var(--paper)] text-[color:var(--ink0)]"
      }`}
    >
      <span aria-hidden className="text-[15px] leading-none">
        {liked ? "♥" : "♡"}
      </span>
      {count} {count === 1 ? "apreciere" : "aprecieri"}
    </button>
  );
}

export function ShareButton({ title }: { title: string }) {
  const onClick = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copiat.");
      }
    } catch {
      /* user cancelled */
    }
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="hard-card-sm inline-flex items-center gap-2 bg-[color:var(--pop-mint)] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)] transition hover:-translate-y-0.5"
    >
      Distribuie →
    </button>
  );
}

export function CommentSection({ slug }: { slug: string }) {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => {
    fetchComments(slug)
      .then(setComments)
      .catch(() => {});
  };
  useEffect(load, [slug]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || body.trim().length < 3) {
      toast.error("Completează numele și un comentariu.");
      return;
    }
    setBusy(true);
    try {
      await addComment(slug, name, body);
      setBody("");
      load();
      toast.success("Comentariu publicat.");
    } catch {
      toast.error("Nu am putut publica comentariul.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mx-auto mt-16 max-w-[760px] px-6">
      <h2 className="mb-6 border-b-2 border-[color:var(--ink0)] pb-3 font-condensed text-[26px] font-bold uppercase tracking-tight text-[color:var(--ink0)]">
        Comentarii ({comments.length})
      </h2>

      <form onSubmit={submit} className="hard-card bg-[color:var(--pop-sun)] p-6">
        <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]/70">
          Numele tău
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          placeholder="Ex: Andrei, Bistro Central"
          className="mt-2 w-full border-2 border-[color:var(--ink0)] bg-[color:var(--paper)] px-3 py-2 text-[15px] text-[color:var(--ink0)] outline-none"
        />
        <label className="mt-4 block text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--ink0)]/70">
          Comentariu
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={4}
          maxLength={1200}
          placeholder="Ce ai încercat la tine în local?"
          className="mt-2 w-full resize-y border-2 border-[color:var(--ink0)] bg-[color:var(--paper)] px-3 py-2 text-[15px] leading-relaxed text-[color:var(--ink0)] outline-none"
        />
        <button
          type="submit"
          disabled={busy}
          className="hard-card-sm mt-4 bg-[color:var(--ink0)] px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--paper)] transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {busy ? "Se publică…" : "Publică comentariul"}
        </button>
      </form>

      <ul className="mt-8 space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="hard-card-sm flex gap-4 bg-[color:var(--paper)] p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[color:var(--ink0)] bg-[color:var(--pop-mint)] text-[13px] font-bold text-[color:var(--ink0)]">
              {initials(c.author_name) || "?"}
            </span>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[color:var(--ink0)]">
                {c.author_name}{" "}
                <span className="font-medium normal-case tracking-normal text-[color:var(--ink0)]/50">
                  · {timeAgo(c.created_at)}
                </span>
              </p>
              <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[color:var(--ink0)]/85">
                {c.body}
              </p>
            </div>
          </li>
        ))}
        {comments.length === 0 && (
          <li className="text-[15px] text-[color:var(--ink0)]/55">
            Niciun comentariu încă — scrie primul.
          </li>
        )}
      </ul>
    </section>
  );
}
