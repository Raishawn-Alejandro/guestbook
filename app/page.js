// "use client" means this page runs in the visitor's browser,
// so it can react to typing and button clicks.
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  // "State" = values the page remembers and re-draws when they change.
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Read every message from the "messages" table, newest first.
  async function loadMessages() {
    const { data, error } = await supabase
      .from("messages")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Could not load messages: " + error.message);
    } else {
      setMessages(data);
    }
    setLoading(false);
  }

  // Run loadMessages once when the page first opens.
  useEffect(() => {
    loadMessages();
  }, []);

  // Runs when the visitor clicks "Sign the guestbook".
  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setError("");

    if (!name.trim() || !message.trim()) {
      setError("Please fill in both your name and a message.");
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from("messages")
      .insert({ name: name.trim(), message: message.trim() });
    setSaving(false);

    if (error) {
      setError("Could not save your message: " + error.message);
      return;
    }

    // Clear the form and reload the list so the new message shows up.
    setName("");
    setMessage("");
    loadMessages();
  }

  return (
    <main className="container">
      <h1>Guestbook</h1>
      <p className="subtitle">Leave a note for everyone to see.</p>

      <form onSubmit={handleSubmit} className="card">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          placeholder="Your name"
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="Say hello!"
        />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Sign the guestbook"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>

      <h2>Messages</h2>
      {loading && <p>Loading...</p>}
      {!loading && messages.length === 0 && <p>No messages yet. Be the first!</p>}

      <ul className="messages">
        {messages.map((m) => (
          <li key={m.id} className="card">
            <strong>{m.name}</strong>
            <span className="date">
              {new Date(m.created_at).toLocaleString()}
            </span>
            <p>{m.message}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
