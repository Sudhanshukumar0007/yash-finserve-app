# Yash Finserve Deployment Guide 🚀

Your Codebase is officially production-ready! There are zero placeholders remaining. The frontend is cleanly mapped to your Mongoose database, and Nodemailer is securely configured. 

Follow these steps faithfully to take your app from local to live.

---

## Part 1: Deploying the Backend (Render)
Render offers an excellent free tier for Node.js backends.

1. **Push your code to GitHub**! Create a repository (e.g. `yash-finserve-backend`) and push the `/backend` folder.
2. Go to **[Render.com](https://render.com/)**, log in, and click **New > Web Service**.
3. Connect your GitHub repository.
4. Fill in the build settings exactly like this:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Scroll down to **Environment Variables** and click **Advanced -> Add from .env**.
6. Copy the *entire contents* of your local `.env` file and paste it into the Render box.
   - **Important:** Make sure `NODE_ENV` is set to `production`.
7. Hit **Create Web Service**. 
8. It will take a few minutes to build. Once it says "Live", copy your new backend URL (e.g., `https://yash-finserve-backend.onrender.com`).

---

## Part 2: Deploying the Frontend (Vercel)
Vercel is the fastest and best place to host a Vite-React app.

1. **Commit and Push** your `/frontend` folder to another GitHub repository (e.g., `yash-finserve-frontend`).
2. Go to **[Vercel.com](https://vercel.com/)** and click **Add New > Project**.
3. Import your frontend repository.
4. Vercel will auto-detect that it is a Vite project. Under **Environment Variables**, you *must* add one specific key so the frontend knows where the new backend is:
   - **Name:** `VITE_API_URL`
   - **Value:** *(Paste your Render URL here — eg: `https://yash-finserve-backend.onrender.com`)*
5. Click **Deploy**.

---

## Part 3: Final Security & Whitelisting
Once Vercel gives you your live frontend URL (e.g., `https://yash-finserve.vercel.app`):

1. Go back into your **Render Dashboard** (for the Backend).
2. Go to the **Environment** tab.
3. Find your `FRONTEND_URL` variable, edit it, and change it from `http://localhost:5173` to your brand new Vercel URL! 
4. Click **Save** (Render will quickly restart).

### ⏳ A Note on Free Hosting
Since Render's free tier puts backends to "sleep" after 15 minutes of no visitors, the *very first* person to submit a contact form during the day might experience a 30-second loading delay while the backend wakes up. Every submission after that will be super fast!

Enjoy your brand new Full-Stack application!
