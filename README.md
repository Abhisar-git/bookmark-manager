# Real-Time Bookmark Vault

A secure, full-stack web application designed for managing personal bookmarks with instantaneous synchronization. This project was developed as part of the Advanced Web Development curriculum at IIIT Senapati.

---

## 🚀 Live Deployment
**Production URL:** [INSERT YOUR VERCEL LINK HERE]  
**GitHub Repository:** [INSERT YOUR GITHUB LINK HERE]

---

## 📋 Requirements Traceability Matrix

| Requirement | Description | Status | Implementation Detail |
| :--- | :--- | :--- | :--- |
| **#1** | **Google Authentication** | ✅ | Implemented via Supabase Auth and Google Cloud OAuth 2.0. |
| **#2 & #5** | **CRUD & UI** | ✅ | Built with Next.js Server Actions and a responsive Tailwind CSS grid. |
| **#3** | **Data Privacy (RLS)** | ✅ | Database-level protection via PostgreSQL Row Level Security. |
| **#4** | **Real-Time Sync** | ✅ | Utilizes Supabase `postgres_changes` via WebSockets. |
| **#6** | **Deployment** | ✅ | Successfully hosted on Vercel with CI/CD integration. |

---

## 🛠️ Tech Stack

* **Framework:** Next.js 15 (App Router)
* **Database & Auth:** Supabase (PostgreSQL)
* **Styling:** Tailwind CSS
* **Language:** TypeScript
* **Real-time Engine:** Supabase Realtime (WebSockets)

---

## ⚙️ Local Development Setup

1.  **Clone the Repository:**
    ```bash
    git clone <your-repo-url>
    cd bookmark-vault
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
    ```

4.  **Database Configuration:**
    Run the following SQL in your Supabase SQL Editor to enable Real-time broadcasting for the bookmarks table:
    ```sql
    alter publication supabase_realtime add table bookmarks;
    ```

5.  **Run the App:**
    ```bash
    npm run dev
    ```

---

## 🧠 Technical Challenges & Resolutions

### **1. Next.js 15 Async Cookie Handling**
In Next.js 15, `cookies()` is an asynchronous function. This caused initial issues with the Supabase SSR package. I resolved this by refactoring the `createClient` utility to be an `async` function and ensuring all middleware and server components properly `await` the client initialization.

### **2. Real-time Subscription Handshake**
Initial testing showed that UI updates required a page refresh. This was debugged and fixed by:
* Enrolling the `bookmarks` table into the `supabase_realtime` publication.
* Updating the RLS `SELECT` policy to explicitly allow authenticated users to listen to their specific `user_id` channel.

### **3. OAuth Origin Mismatches**
Faced `redirect_uri_mismatch` errors during production deployment. This was resolved by accurately configuring the "Authorized JavaScript Origins" and "Redirect URIs" in the Google Cloud Console to match the Vercel production domain.

---

## 🔒 Security Implementation
The application uses **Row Level Security (RLS)** to ensure data isolation. Even if a user attempts to access the API directly, the database rejects any request where `auth.uid() != user_id`, ensuring absolute privacy for every user's bookmark collection.

---

## 🧪 Testing Protocol
* **Authentication:** Verified login/logout flow via Google OAuth.
* **Real-time:** Confirmed that adding a bookmark in Chrome reflects in an Incognito Firefox window in <1 second.
* **Responsiveness:** Verified layout integrity on Mobile, Tablet, and Desktop resolutions.
