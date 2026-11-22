# Complete Setup Guide: MongoDB Atlas & Google OAuth 2.0

Follow this step-by-step guide to configure your database and authentication for local development and production deployment.

---

## 1. MongoDB Atlas Setup (Step-by-Step)

### Step 1.1: Create an Atlas Account
1. Visit [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Click **Try Free** and register using your Google account or email.

### Step 1.2: Create a Free Cluster (M0 Sandbox)
1. In the MongoDB Atlas dashboard, click **+ Create** or **Create a Deployment**.
2. Select the **M0 Free** cluster tier (Shared, free forever).
3. Choose a cloud provider and region closest to your location (e.g., AWS / `ap-south-1` Mumbai or Europe/US).
4. Name your cluster (e.g., `Cluster0`) and click **Create Deployment**.

### Step 1.3: Create Database User Credentials
1. Atlas will prompt you for a **Username** and **Password**.
2. Enter a username (e.g., `vault_admin`).
3. Click **Autogenerate Secure Password** or enter a strong password.
4. **Copy and save this password immediately.** (Never share or commit this password).
5. Click **Create Database User**.

### Step 1.4: Configure Network Access (IP Whitelist)
1. Under **Where would you like to connect from?**, select **My Local Environment**.
2. For local development, click **Add Current IP Address**.
3. For cloud hosting (Render), navigate to **Security** -> **Network Access** in the left sidebar, click **+ Add IP Address**, and select **Allow Access from Anywhere (`0.0.0.0/0`)**.

### Step 1.5: Obtain the Connection String
1. In the database overview, click **Connect**.
2. Under "Connect to your application", select **Drivers** (Driver: `Node.js`, Version: `6.7 or later`).
3. Copy the SRV connection URI:
   ```text
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
4. Replace `<username>` and `<password>` with your database user credentials.
5. Append the database name `bodyvault` before the query parameter:
   ```text
   mongodb+srv://vault_admin:YOUR_PASSWORD@cluster0.abcde.mongodb.net/bodyvault?retryWrites=true&w=majority
   ```
6. Paste this URI into `server/.env` as:
   ```env
   MONGODB_URI=mongodb+srv://vault_admin:YOUR_PASSWORD@cluster0.abcde.mongodb.net/bodyvault?retryWrites=true&w=majority
   ```

---

## 2. Google OAuth 2.0 Setup (Step-by-Step)

### Step 2.1: Create a Google Cloud Project
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Click the project dropdown in the top bar and select **New Project**.
3. Project Name: `Body Measurement Vault`.
4. Click **Create**.

### Step 2.2: Configure OAuth Consent Screen
1. In the left navigation menu, go to **APIs & Services** -> **OAuth consent screen** (or **Google Auth Platform**).
2. Choose User Type: **External** and click **Create**.
3. **App Information**:
   - App name: `Body Measurement Vault`
   - User support email: Select your email
   - Developer contact email: Enter your email
4. Click **Save and Continue**.
5. **Scopes**:
   - Click **Add or Remove Scopes**.
   - Check `userinfo.email` and `userinfo.profile`.
   - Click **Update** -> **Save and Continue**.
6. **Test Users**:
   - Under Test Users, click **+ Add Users**.
   - Enter your personal Google email address (the one you will test with).
   - Click **Add** -> **Save and Continue**.

### Step 2.3: Create OAuth Client Credentials
1. In the left menu, click **Credentials**.
2. Click **+ Create Credentials** at the top -> select **OAuth client ID**.
3. Application type: **Web application**.
4. Name: `Body Measurement Vault Web Client`.
5. **Authorized JavaScript origins**:
   - `http://localhost:5173` (Frontend Vite port)
   - `http://localhost:5000` (Backend Express port)
6. **Authorized redirect URIs**:
   - `http://localhost:5000/auth/google/callback`
7. Click **Create**.
8. A modal appears displaying your **Client ID** and **Client Secret**.
9. Copy both values into `server/.env`:
   ```env
   GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-your_client_secret_here
   ```

---

## 3. Running Locally

### Start Backend
```bash
cd server
npm run dev
```

### Start Frontend
```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.
