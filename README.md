# Abass Shaban – Personal Software Engineering Portfolio
### *Futuristic CyberTech Portfolio Website*

An ultra-modern, high-performance personal portfolio engineered for **Abass Shaban**, specializing in **Software Development**, **Cybersecurity**, and **Machine Learning**. Built with a deep dark CyberTech aesthetic, interactive Three.js 3D background, glowing purple neon elements, glassmorphism cards, and smooth GSAP animations.

---

## ⚡ Color Scheme & Design System

- **Primary Purple:** `#4b0082` (Deep Indigo / Imperial Purple)
- **Soft Lavender:** `#e6e6fa`
- **Background:** `#080510` (Deep Cosmic Dark Purple/Black)
- **Secondary Background:** `#120b20`
- **Glow Accents:** `#8a2be2`, `#9d4edd`, `#c084fc`
- **Typography:** *Orbitron* (Cybertech display), *Space Grotesk* (Headings), *Inter* (Body), *Fira Code* (Technical badges)

---

## 🚀 Key Features

1. **Interactive 3D Three.js & GLSL Custom Shaders**:
   - **Procedural Cyber Grid Shader (`CyberGridShader`)**: Custom GLSL vertex & fragment shaders computing anti-aliased Tron highway grid lines, traveling forward laser energy waves (`uTime`), and reactive mouse surface ripples (`uMouse`).
   - **Quantum Neural Energy Core (`QuantumCoreShader`)**: Floating 3D holographic sphere with dynamic vertex noise wave displacement, Fresnel rim illumination, and horizontal cyber matrix scanlines.
   - **Procedural Photon Stream Shader (`PhotonStreamShader`)**: Custom GLSL particle points with distance attenuation and soft glowing procedural falloff discs.
   - **Avatar Holographic HUD Shader (`AvatarHologramShader`)**: Dedicated WebGL canvas rendering rotating concentric cyber rings, segmented counter-rotating arcs, radar sweep pulse beams, and interactive electromagnetic ripples behind your logo/photo.
   - **Interconnected Neural Network (Plexus)**: Glowing purple/lavender node network with proximity-based dynamic line segments.
   - **Floating Wireframe Geometries**: Toruses, octahedrons, and cyber cubes with additive blending.
   - **Performance Optimizations**: Automatic render pause when off-screen, particle count reduction on mobile, and full `prefers-reduced-motion` support.

2. **8 Complete Portfolio Pages & Sections**:
   - **Hero Section**: CyberTech command interface, animated typing role cycle, quick CTAs, holographic avatar frame featuring the metallic logo, and scroll-down mouse animation.
   - **About Me ("Beyond the Code")**: Professional overview, key experience highlights, and 3 distinct expertise cards (*Software Development*, *Cybersecurity*, *Machine Learning*).
   - **Technical Skills**: Organized into 4 categories (*Programming & Web Dev*, *Cybersecurity*, *Machine Learning & AI*, *Databases & Tools*) with technology badges.
   - **Projects / My Work ("Turning Ideas Into Reality")**: Interactive project cards with categories (*Web Development*, *Cybersecurity*, *Machine Learning*), 3D card tilt & glare physics, technology tags, and modal preview.
   - **Experience Timeline ("My Professional Journey")**: 1-year practical development milestones, role highlights, and key achievements.
   - **Services ("What I Can Do For You")**: 6 tailored offerings with deliverable checklists and glowing hover micro-interactions.
   - **Contact Me**: Client-side form validation, real email integration via Formspree or Web3Forms, direct mailto fallback, and zero fake success confirmations.
   - **Social Media & Connect**: Dedicated cards for WhatsApp, LinkedIn, GitHub, X (Twitter), Instagram, Facebook, and Email.

3. **Custom Interactive Cyber Cursor** (Desktop only):
   - Custom pointer dot and trailing magnetic glowing ring with hover expansion.

4. **Sticky Glassmorphism Navbar**:
   - Responsive mobile slide-in drawer, active scroll spy section tracker, and quick "Let's Talk" button.

5. **Animated Terminal Preloader**:
   - Cyber boot sequence displaying progress percentage and initialization status.

6. **Back-to-Top Button**:
   - Circular SVG progress ring indicating page scroll depth.

---

## 📁 Project Structure

```
my-portfolio/
├── index.html                  # Main portfolio webpage
├── Sleek Metallic QX Logo (1).png  # Original high-res metallic logo
├── assets/
│   └── images/
│       └── logo.png            # Metallic logo asset
├── css/
│   ├── cyber-theme.css         # Design system tokens, variables & typography
│   ├── style.css               # Component layout, cards, animations, 3D canvas
│   └── responsive.css          # Responsive design for mobile, tablet & desktop
├── js/
│   ├── config.js               # ⭐ CENTRAL CONFIGURATION FILE (Edit everything here!)
│   ├── three-background.js     # Three.js 3D canvas with GLSL grid, core & photon shaders
│   ├── hologram-shader.js      # Dedicated WebGL HUD holographic shader for avatar frame
│   ├── contact.js              # Real contact validation & email delivery logic
│   └── main.js                 # UI interactions, typewriter, tilt, scroll spy
└── README.md                   # Documentation and customization guide
```

---

## 🛠️ How to Customize in 1 Place (`js/config.js`)

All personal information, social media links, projects, and email settings can be updated directly inside `js/config.js`.

### 1. Your Social Media Links
In `js/config.js`, your verified handles are configured:
- **WhatsApp Channel:** [`https://whatsapp.com/channel/0029Vb94VjOLSmbSOGks4n02`](https://whatsapp.com/channel/0029Vb94VjOLSmbSOGks4n02) (Direct channel invite)
- **LinkedIn:** `https://www.linkedin.com/in/abass-shaban-83b345336`
- **GitHub:** `https://github.com/Abass-Shaban`
- **X (Twitter):** `https://x.com/AbassShaban_25`
- **Instagram:** `https://www.instagram.com/shaba_abass`
- **Email:** `abassshaban9@gmail.com`

### 2. Your Real GitHub Repositories
The **View Project** and **GitHub** buttons on the portfolio directly link to your active repositories:
- **Yassah Firm:** `https://github.com/Abass-Shaban/yassah-firm`
- **Fashion Store:** `https://github.com/Abass-Shaban/fashion`
- **Cars Showcase:** `https://github.com/Abass-Shaban/cars`
- **Blaque Hotel:** `https://github.com/Abass-Shaban/blaque-hotel`

### 2. Adding Your Own Photograph
Place your image in `assets/images/` (e.g., `assets/images/abass.jpg`) and update `js/config.js`:
```javascript
personal: {
  profileImage: "assets/images/abass.jpg",
  // ...
}
```

### 3. Adding Your Real Projects
In `js/config.js`, update the `projects` array with your actual projects, screenshots, and repository links:
```javascript
{
  id: "my-real-project",
  title: "My Custom Project Name",
  category: "web-development", // 'web-development' | 'cybersecurity' | 'machine-learning'
  categoryLabel: "Web Development",
  description: "Detailed description of the problem solved and architecture.",
  technologies: ["React", "Node.js", "PostgreSQL"],
  imageType: "web",
  githubUrl: "https://github.com/your-username/your-repo",
  liveUrl: "https://your-demo-url.com",
  isSample: false
}
```

### 4. Activating the Contact Form to Send Directly to Your Email
The form is already wired to send to `abassshaban9@gmail.com`. You can choose between:

- **Formspree (Recommended & Free)**:
  1. Go to [https://formspree.io](https://formspree.io) and register `abassshaban9@gmail.com`.
  2. Create a form and copy your endpoint URL (e.g., `https://formspree.io/f/mqkrvbzp`).
  3. Paste it in `js/config.js`:
     ```javascript
     contactService: {
       serviceType: "formspree",
       formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID"
     }
     ```

- **Web3Forms (Free, no login needed)**:
  1. Get a free access key at [https://web3forms.com](https://web3forms.com) entered for `abassshaban9@gmail.com`.
  2. Set `serviceType: "web3forms"` and paste your `web3formsAccessKey` in `js/config.js`.

> **Note:** If no backend endpoint is configured or if a network error occurs, the form provides a 1-click fallback that launches the sender's email client directly to `abassshaban9@gmail.com` with their message pre-filled. **No fake success messages are ever displayed.**

---

## 🌐 Running Locally & Testing

You can run this project locally without any complex installation:

### Option A: Open Directly
Double-click `index.html` to open it in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option B: Local Python Web Server
Open PowerShell in the project directory and run:
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

---

## 🚀 One-Click Deployment

This portfolio is static and ready to deploy instantly:

## 🚀 Deploying to Vercel (Step-by-Step)

The portfolio includes a pre-configured [`vercel.json`](file:///c:/Users/abbas/Documents/MY%20Projects/my%20portfolio/vercel.json) optimized for high-speed edge delivery, security headers, and asset caching.

### Method 1: Via GitHub (Recommended)
1. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new).
   - Name the repository (e.g. `portfolio` or `abass-shaban-portfolio`).
   - Leave it **Public** and click **Create repository**.
2. **Upload Your Files**:
   - Click **"uploading an existing file"** on GitHub, or push via git.
   - Drag and drop all files from this folder (`index.html`, `assets/`, `css/`, `js/`, `vercel.json`, `README.md`).
   - Click **Commit changes**.
3. **Deploy on Vercel**:
   - Visit [vercel.com](https://vercel.com) and log in with your GitHub account.
   - Click **"Add New..." > "Project"**.
   - Select your new repository and click **Import**.
   - Framework Preset: Leave as **Other** (it is static HTML/CSS/JS).
   - Root Directory: `./` (default).
   - Click **Deploy**.
4. **Live Site**:
   - Within seconds, Vercel will assign a live URL: `https://<your-project>.vercel.app` with free SSL and worldwide CDN distribution.
   - Every time you push an update to GitHub, Vercel automatically deploys the changes.

### Method 2: Via Vercel CLI
If you have Node.js and Vercel CLI installed:
```powershell
npm i -g vercel
vercel
```
Follow the interactive prompts and select default options.

---

---

## 📄 License
Designed and engineered for **Abass Shaban**. All rights reserved © 2026.
