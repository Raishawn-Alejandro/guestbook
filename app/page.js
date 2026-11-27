// "use client" means this page runs in the visitor's browser,
// so it can react to typing and button clicks.
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// The most characters allowed. These match the rules in Supabase,
// so the page and the database always agree.
const NAME_LIMIT = 50;
const MESSAGE_LIMIT = 500;

export default function Home() {
  // "State" = values the page remembers and re-draws when they change.
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // .trim() removes spaces at the start and end, so "   " becomes "".
  // That way a name or message made only of spaces counts as empty.
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();
  const canSubmit =
    trimmedName.length > 0 &&
    trimmedMessage.length > 0 &&
    trimmedName.length <= NAME_LIMIT &&
    trimmedMessage.length <= MESSAGE_LIMIT &&
    !saving;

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
    setSuccess("");

    // Double-check before sending, in case the button was clicked anyway.
    if (!trimmedName || !trimmedMessage) {
      setError("Please write your name and a message first.");
      return;
    }
    if (trimmedName.length > NAME_LIMIT || trimmedMessage.length > MESSAGE_LIMIT) {
      setError("Your name or message is too long.");
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from("messages")
      .insert({ name: trimmedName, message: trimmedMessage });
    setSaving(false);

    if (error) {
      setError("Could not save your message: " + error.message);
      return;
    }

    // Clear the form and reload the list so the new message shows up.
    setName("");
    setMessage("");
    setSuccess("Thanks for signing! 🎉");
    loadMessages();
  }

  return (
    <main className="container">
      <header className="hero">
        <div className="hero-emoji" aria-hidden="true">👋</div>
        <h1>Guestbook</h1>
        <p className="subtitle">Say hi and leave a note for everyone to see.</p>
      </header>

      <form onSubmit={handleSubmit} className="card form">
        <div className="field">
          <div className="label-row">
            <label htmlFor="name">Your name</label>
            <Counter used={name.length} limit={NAME_LIMIT} />
          </div>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={NAME_LIMIT}
            placeholder="e.g. Alex"
            autoComplete="name"
          />
        </div>

        <div className="field">
          <div className="label-row">
            <label htmlFor="message">Message</label>
            <Counter used={message.length} limit={MESSAGE_LIMIT} />
          </div>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={MESSAGE_LIMIT}
            rows={4}
            placeholder="Write something nice..."
          />
        </div>

        {/* The button stays greyed out until both boxes have real text. */}
        <button type="submit" disabled={!canSubmit}>
          {saving ? "Saving..." : "Sign the guestbook"}
        </button>

        {error && <p className="notice error">{error}</p>}
        {success && <p className="notice success">{success}</p>}
      </form>

      <section>
        <h2>
          Messages <span className="count">{messages.length}</span>
        </h2>

        {loading && <p className="empty">Loading messages...</p>}
        {!loading && messages.length === 0 && (
          <p className="empty">No messages yet. Be the first to sign! ✍️</p>
        )}

        <ul className="messages">
          {messages.map((m) => (
            <li key={m.id} className="card message">
              <div className="avatar" aria-hidden="true">
                {m.name.charAt(0).toUpperCase()}
              </div>
              <div className="message-body">
                <div className="message-head">
                  <strong>{m.name}</strong>
                  <time dateTime={m.created_at}>
                    {new Date(m.created_at).toLocaleString()}
                  </time>
                </div>
                <p>{m.message}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

// A small "12 / 50" counter that turns orange near the limit.
function Counter({ used, limit }) {
  const nearLimit = used >= limit * 0.9;
  return (
    <span className={nearLimit ? "counter near-limit" : "counter"}>
      {used} / {limit}
    </span>
  );
}
