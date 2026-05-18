# 📸 Photo Booth App

A React + TypeScript photobooth web application where users can:

* Capture 4 photos automatically
* Use a countdown timer between shots
* Generate a classic photobooth-style photo strip
* Download the final image

---

# 🚀 Live Demo

🔗 [https://photobooth-app-vert.vercel.app/](https://photobooth-app-vert.vercel.app/)

---

# 🛠️ Tech Stack

* React
* TypeScript
* Vite
* Styled Components
* HTML Canvas API
* Browser Camera API (`getUserMedia`)

---

# ✨ Features

* Webcam preview
* Automatic 4-photo capture flow
* Countdown before each capture
* Photo strip generation
* Download final strip as PNG
* Mobile-friendly camera support
* HTTPS deployment for camera permissions

---

# 📂 Project Structure

```txt
src/
├── components/
│   ├── Camera/
│   ├── Countdown/
│   ├── PhotoStrip/
│   ├── Controls/
│
├── hooks/
│   ├── useCamera.ts
│   ├── useCountdown.ts
│
├── utils/
│   ├── capturePhoto.ts
│   ├── createPhotoStrip.ts
│   ├── downloadImage.ts
│   ├── delay.ts
│
├── constants/
│   ├── photobooth.ts
│
├── types/
│   ├── photo.ts
│
├── styles/
│   ├── GlobalStyles.ts
│   ├── theme.ts
│
├── App.tsx
├── main.tsx
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone <your-repo-url>
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

---

# 📦 Build

```bash
npm run build
```

---

# 🌐 Deployment

This app is deployed on Vercel.

Live URL:

[https://photobooth-app-vert.vercel.app/](https://photobooth-app-vert.vercel.app/)

---

# 📸 How It Works

1. User opens the app
2. Camera permission is requested
3. User starts the photo session
4. Countdown begins before each capture
5. 4 photos are captured automatically
6. Photos are combined into a photobooth strip
7. User downloads the final image

---

# 🔮 Future Improvements

* Multiple strip templates
* Filters and effects
* GIF generation
* QR code downloads
* Social sharing
* Print-ready layouts
* Camera flash animation
* Shutter sound effects
* Dark/light themes

---

# 📄 License

MIT License
