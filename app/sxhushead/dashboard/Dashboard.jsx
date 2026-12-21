"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./dashboard.module.css";

export default function Dashboard({ initialPosts }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");

  const visible = posts
    .filter((p) => filter === "all" || p.status === filter)
    .filter((p) => `${p.title} ${p.content} ${p.author}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  async function send(id, method, body) {
    setError("");
    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body && JSON.stringify(body),
      });
      if (res.status === 401) return router.replace("/admin/login");
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      return data;
    } catch {
      setError("The change was not saved. Try again.");
    }
  }

  const replace = (post) => setPosts((list) => list.map((p) => (p.id === post.id ? post : p)));

  async function save(e) {
    e.preventDefault();
    const post = await send(draft.id, "PATCH", { title: draft.title, content: draft.content });
    if (post) {
      replace(post);
      setDraft(null);
    }
  }

  async function toggle(p) {
    const status = p.status === "published" ? "hidden" : "published";
    const post = await send(p.id, "PATCH", { status });
    if (post) replace(post);
  }

  async function remove(p) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    if (await send(p.id, "DELETE")) setPosts((list) => list.filter((x) => x.id !== p.id));
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  const count = (status) => posts.filter((p) => p.status === status).length;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Manage posts</h1>
          <p>{posts.length} total, {count("published")} published, {count("hidden")} hidden</p>
        </div>
        <button onClick={logout}>Log out</button>
      </header>

      <div className={styles.toolbar}>
        <input type="search" aria-label="Search posts" placeholder="Search posts" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All posts</option>
          <option value="published">Published</option>
          <option value="hidden">Hidden</option>
        </select>
      </div>

      {error && <p className={styles.error} role="alert">{error}</p>}
      {visible.length === 0 && <p>No posts match.</p>}

      <ul className={styles.list}>
        {visible.map((p) => (
          <li key={p.id} className={styles.post}>
            {draft?.id === p.id ? (
              <form onSubmit={save} className={styles.editor}>
                <input aria-label="Title" required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
                <textarea aria-label="Content" required rows={6} value={draft.content} onChange={(e) => setDraft({ ...draft, content: e.target.value })} />
                <div className={styles.actions}>
                  <button className={styles.primary}>Save changes</button>
                  <button type="button" onClick={() => setDraft(null)}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <h2>{p.title}</h2>
                <small>{p.author}, {p.createdAt.slice(0, 10)}, {p.status}</small>
                <p>{p.content}</p>
                <div className={styles.actions}>
                  <button onClick={() => setDraft(p)}>Edit</button>
                  <button onClick={() => toggle(p)}>{p.status === "published" ? "Hide" : "Publish"}</button>
                  <button className={styles.danger} onClick={() => remove(p)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}