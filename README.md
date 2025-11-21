# Justice for Wildlife Malaysia (JWM) - National Digital Repository

![Status](https://img.shields.io/badge/Status-Prototype-orange?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-Role%20Based-red?style=for-the-badge)

---

## 📋 Executive Summary

The **Justice for Wildlife Malaysia (JWM) Repository** is a mission-critical digital infrastructure designed to modernize the legal framework surrounding wildlife conservation in Malaysia. This centralized platform empowers the **Department of Wildlife and National Parks (PERHILITAN)**, **Attorney General's Chambers (AGC)**, and the **Royal Malaysia Police (PDRM)** with advanced tools to track, prosecute, and convict wildlife criminals.

By integrating **real-time geospatial intelligence**, **AI-driven legal assistance**, and a **secure case archive**, JWM bridges the gap between enforcement on the ground and successful prosecution in the courtroom.

---

## 🚀 Key Capabilities

### 🔐 Centralized Case Intelligence
A secure, immutable ledger of past wildlife crime cases, judgments, and legal precedents.
- **Outcome**: Reduces case research time by 70%.
- **Feature**: Full-text search with metadata filtering (Species, Location, Penalty).

### 🗺️ Geospatial Surveillance (Live Map)
Interactive visualization of wildlife crime hotspots across Peninsular Malaysia, Sabah, and Sarawak.
- **Tech**: Leaflet.js with custom tile layers.
- **Data**: Real-time integration with simulated field reports.

### 🤖 AI Legal Assistant ("Emilia Henderson")
A specialized Large Language Model (LLM) interface trained on the *Wildlife Conservation Act 2010* [Act 716].
- **Function**: Instant retrieval of relevant sections, penalties, and case law.
- **Persona**: Professional, precise, and context-aware legal aide.

### 👨‍⚖️ Expert Witness Directory
A curated registry of forensic experts, DNA analysts, and wildlife biologists.
- **Purpose**: Streamlines the subpoena process for court proceedings.

---

## 🛠️ Technical Architecture

This project is built on a modern, scalable, and type-safe stack designed for performance and security.

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | ![Next.js](https://img.shields.io/badge/Next.js-black?style=flat-square&logo=next.js&logoColor=white) | Server-side rendering and static generation for optimal performance. |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white) | Strict type safety for robust and maintainable code. |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) | Utility-first CSS for rapid and consistent UI development. |
| **UI Library** | ![Shadcn/UI](https://img.shields.io/badge/Shadcn/UI-000000?style=flat-square&logo=shadcnui&logoColor=white) | Accessible, reusable, and customizable component primitives. |
| **Mapping** | ![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white) | Lightweight and mobile-friendly interactive maps. |
| **State** | ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) | Component-based state management. |

---

## 📂 Project Structure

```bash
jwm-microsite/
├── public/              # Static assets (images, icons)
├── src/
│   ├── app/             # Next.js App Router pages
│   │   ├── login/       # Secure authentication portal
│   │   ├── dashboard/   # Main operational dashboard
│   │   └── register/    # Access request protocol
│   ├── components/      # Reusable UI components
│   │   ├── ui/          # Shadcn primitives (Buttons, Cards, Inputs)
│   │   ├── chat-widget  # AI Assistant implementation
│   │   └── hotspot-map  # Interactive map component
│   └── lib/             # Utility functions and helpers
└── ...
```

---

## 🏁 Getting Started

### Prerequisites
- **Node.js** v18.17+
- **npm** or **yarn**

### Installation Protocol

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/synexistech/justice-for-wildlife-malaysia.git
    ```

2.  **Initialize Dependencies**
    ```bash
    cd justice-for-wildlife-malaysia
    npm install
    ```

3.  **Launch Development Environment**
    ```bash
    npm run dev
    ```

4.  **Access System**
    Open `http://localhost:3000` in your secure browser.

---

## 🔮 Future Roadmap (v2.0)

- [ ] **Blockchain Integration**: Immutable chain of custody for digital evidence.
- [ ] **Computer Vision**: Automated species identification from seized device photos.
- [ ] **Predictive Analytics**: AI models to forecast potential poaching hotspots based on seasonal patterns.

---

## ⚖️ Legal Disclaimer

This software is a **high-fidelity prototype** developed for **portfolio and demonstration purposes only**.

1.  **Non-Official**: Not affiliated with PERHILITAN, AGC, or the Government of Malaysia.
2.  **Simulated Data**: All cases, names, and statistics are fictitious.
3.  **Educational Use**: Designed to showcase UI/UX capabilities in a GovTech context.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">
  <p>Developed with ❤️ for Wildlife Conservation</p>
  <p>&copy; 2024 SynexisTech | Justice for Wildlife Malaysia</p>
</div>
