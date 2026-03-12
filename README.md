# Nanoblog — A Twitter-like Microblog

A full-stack microblogging app I developed: post short messages, vote, and manage your own posts. Think of it as a minimal Twitter clone with sign-up, sign-in, and a feed backed by a REST API.

## What it does

- **Posts**: Create, view (latest 5), upvote/downvote, and delete your own posts.
- **Auth**: Sign up, sign in, sign out. Session-based auth with HTTP-only cookies.
- **Frontend**: Angular SPA with routing, forms, and an API service that talks to the backend.
- **Backend**: Express + Sequelize (SQLite), CORS and cookie config for local dev and production.

## Tech stack

| Layer    | Stack |
|----------|--------|
| Frontend | Angular 14, RxJS, HttpClient |
| Backend  | Node.js, Express, Sequelize, SQLite |
| Auth     | express-session, bcrypt |
| Deploy   | Docker, nginx reverse proxy, Let’s Encrypt (HTTPS) |

## Run locally

1. **Backend** (port 3000):
   ```bash
   cd backend && npm install && npm start
   ```
2. **Frontend** (port 4200; proxies `/api` and `/users` to the backend):
   ```bash
   cd frontend && npm install && npm start
   ```
3. Open **http://localhost:4200** and sign up or sign in to post.

## Project layout

- `backend/` — Express app, REST API, session and CORS setup, Sequelize models and routers.
- `frontend/` — Angular app, pages (index, sign-in), components (header, message, new-message), API service and interceptor (credentials).
- `docker-compose.yml` — Production-style run with nginx-proxy and optional HTTPS.

---

## Code highlight: Message delete with auth and ownership

This is a section of the backend I’m particularly happy with: **delete message** in `backend/routers/messages_router.js`. It shows clear responsibility, consistent errors, and a simple security model.

```javascript
messagesRouter.delete("/:id/", isAuthenticated, async (req, res, next) => {
  const message = await Message.findByPk(req.params.id);
  if (message) {
    if (message.UserId !== req.session.userId) {
      return res
        .status(403)
        .json({ error: "You are not authorized to delete this message." });
    } else {
      await message.destroy();
      return res.json(message);
    }
  } else {
    return res
      .status(404)
      .json({ error: `Message(id=${req.params.id}) not found.` });
  }
});
```

**Why it stands out**

- **Readability**: One handler, one job. Flow is linear: find message → check existence → check ownership → delete or return a clear error. No nested callbacks; `isAuthenticated` middleware handles “not logged in” once for all protected routes.
- **Maintainability**: Status codes and error messages are explicit (404 vs 403). Anyone can add logging, metrics, or rate limits in one place without changing the control flow. The same pattern is easy to reuse for “edit message” or other owner-only actions.
- **Design**: Auth is layered: `isAuthenticated` ensures `req.session.userId` exists; the handler then enforces **ownership** (only the author can delete). That keeps authorization logic next to the resource instead of scattered. Returning the deleted resource in the success response is consistent with the rest of the API and helps the client update the UI.
- **Efficiency**: A single `findByPk` and then either `destroy()` or an immediate response. No extra queries when the message is missing or not owned.

So this snippet is a good example of **readable, maintainable, and secure-by-design** API code in this project.
