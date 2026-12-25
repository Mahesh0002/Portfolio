export interface Project {
  id: string;
  title: string;
  summary: string;
  status: string;
  statusLabel: string;
  role: string;
  tech: string[];
  dates: string;
  repo?: string;
  demo?: string;
  api?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "accident-severity",
    title: "Traffic Accident Severity Classification",
    summary:
      "Multimodal crash severity classification system scaling from an image-based YOLOv11m + EfficientNet-B0 pipeline to a 3,002-clip ordinal video ensemble (69.84% test accuracy, 0.7136 QWK on a 451-clip held-out split) with frame-level sampling and an IEEE manuscript in progress.",
    status: "research",
    statusLabel: "Research (web app shipped)",
    role: "Co-author & contributor (team of 3, with Abhiram and Aishwarya)",
    tech: [
      "Python",
      "PyTorch",
      "TensorFlow/Keras",
      "YOLOv11m",
      "EfficientNet-B0",
      "Video Swin-T 3D",
      "MoViNet-A2",
      "BiGRU-Attention",
      "FastAPI",
      "Cloudflare Workers",
    ],
    dates: "Dec 2025 – Present",
    repo: "https://github.com/Mahesh0002/Accident-Severity",
    demo: "https://trafficaccidentseverity.l7310956.workers.dev",
    api: "https://lord731095-accidentseverity-api.hf.space",
  },
  {
    id: "project-omega",
    title: "Project OMEGA",
    summary:
      "Neuro-symbolic regression engine pairing a 2-layer Transformer Actor-Critic network with batched MCTS, plain sequence hashing, L-BFGS constant optimization, and iterative residual peeling to recover governing equations from noisy dynamical systems such as the Duffing oscillator. Includes a React/Vite/GSAP architecture visualizer.",
    status: "research",
    statusLabel: "Research",
    role: "Solo",
    tech: ["Python", "PyTorch", "C++", "SymPy", "React", "Vite", "GSAP"],
    dates: "Feb 2026 – Present",
    repo: "https://github.com/Mahesh0002/projectOmega",
  },
  {
    id: "jotai",
    title: "Jōtai",
    summary:
      "Local-first productivity dashboard combining daily Japanese kanji/vocabulary drills, hybrid search/RAG, and an integrated assistant powered by local quantized LLMs via Ollama alongside Gemini and Deepgram voice API support.",
    status: "shipped",
    statusLabel: "Shipped",
    role: "Solo",
    tech: [
      "React",
      "TypeScript",
      "TanStack Router/Query",
      "Tailwind CSS v4",
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "SQLite (WAL, FTS5)",
      "Ollama",
      "Google Gemini API",
      "Deepgram API",
    ],
    dates: "Jan 2025 – Present",
    repo: "https://github.com/Mahesh0002",
    demo: "https://jotai-dashboard.vercel.app",
  },
  {
    id: "lollypop-cpp",
    title: "lollypop-cpp",
    summary:
      "Local-first, Apple Music–inspired music player for Arch Linux built with C++20 and GTK4, featuring SQLite library indexing, MPRIS media controls, MusicBrainz/iTunes metadata tagging, synced .lrc lyrics, and a Cava-driven progress bar visualizer.",
    status: "in-progress",
    statusLabel: "In progress",
    role: "Solo",
    tech: [
      "C++20",
      "GTK4",
      "SQLite",
      "MPRIS",
      "Python",
      "yt-dlp",
      "Cava",
      "MusicBrainz & iTunes APIs",
    ],
    dates: "Oct 2026 – Present",
    repo: "https://github.com/Mahesh0002/lollypop-cpp",
  },
];
