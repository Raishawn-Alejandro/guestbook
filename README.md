# Guestbook (Next.js + Supabase)

Visitors type their name and a message, click the button, and the message is
saved in Supabase. All messages show below the form, newest first.

## What each file does

| File | What it's for |
|---|---|
| `package.json` | The list of tools the app needs (Next.js, React, Supabase) and the commands to run it. |
| `app/layout.js` | The outer shell of every page (the `<html>` and `<body>`). |
| `app/page.js` | The guestbook page: the form, saving a message, and showing the list. |
| `app/globals.css` | How the page looks (colours, spacing). |
| `lib/supabase.js` | Connects to your Supabase project using the values in `.env.local`. |
| `supabase/setup.sql` | Creates the `messages` table and its security rules. Run once in Supabase. |
| `.env.local.example` | A template for your secret settings file. Safe to share. |
| `.gitignore` | Files git must never upload to GitHub, including `.env.local`. |

## Step 1: Put the files in your folder
Copy everything in this folder into your project folder and open it in VS Code.

## Step 2: Create the table in Supabase
1. Open your project at supabase.com.
2. Go to **SQL Editor**, click **New query**.
3. Paste everything from `supabase/setup.sql` and click **Run**.

This makes the `messages` table (`id`, `name`, `message`, `created_at`) and the
rules: anyone can read and add messages, nobody can edit or delete them.
(If you already ran the policy SQL earlier, running this again is safe.)

## Step 3: Create your .env.local file
1. In VS Code, make a copy of `.env.local.example` and name it `.env.local`.
2. In Supabase go to **Project Settings > API** (or **Connect**) and copy:
   - the **Project URL** into `NEXT_PUBLIC_SUPABASE_URL`
   - the **anon public** key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Save the file.

Use only the **anon** key. Never use the `service_role` key here: it bypasses
all your security rules.

## Step 4: Run it on your computer
In the VS Code terminal (**Terminal > New Terminal**):

```bash
npm install     # downloads the tools listed in package.json (first time only)
npm run dev     # starts the app
```

Open http://localhost:3000, sign the guestbook, and your message appears below.
If you change `.env.local`, stop the app (Ctrl+C) and run `npm run dev` again.

## Step 5: Check .env.local stays off GitHub
`.gitignore` contains `.env.local` (and `.env*.local`). After you run `git init`
(or if the folder is already a git repo), check with:

```bash
git check-ignore -v .env.local
```

If it prints a line mentioning `.gitignore`, the file is ignored. Also run
`git status`: `.env.local` should **not** be in the list.

## Step 6: Deploy on Vercel
Because `.env.local` is not uploaded, Vercel needs the values too. In your Vercel
project go to **Settings > Environment Variables** and add
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` with the same
values, then redeploy.
