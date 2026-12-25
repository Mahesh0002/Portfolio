export interface ResearchEntry {
  id: string;
  title: string;
  question: string;
  method: string;
  state: "in-progress" | "completed";
  stateLabel: string;
  finding: string;
}

export const RESEARCH: ResearchEntry[] = [
  {
    id: "accident-severity",
    title: "Multimodal Traffic Accident Severity Classification",
    question:
      "Can fusing 3D spatiotemporal video models, object-level bounding-box kinematics, and ordinal learning improve crash severity classification (minor, moderate, severe) on dashcam video?",
    method:
      "Scaled an earlier image-based YOLOv11m + EfficientNet-B0 pipeline (73–74% accuracy) to a 3,002-clip multimodal video corpus (Nexar + DoTA expansion, 748 unique unlabeled clips on Hugging Face). Evaluated an ordinal ensemble combining Cross-Modal BiGRU-Attention, Phase-Descriptor Networks, 5-fold Video Swin-T 3D, MoViNet-A2, and 8-D YOLOv11m bounding-box kinematics. IEEE-format manuscript in drafting with Abhiram and Aishwarya.",
    state: "in-progress",
    stateLabel: "In progress",
    finding:
      "On the 451-clip held-out test split, the ordinal multimodal ensemble achieved 69.84% test accuracy and 0.7136 Quadratic Weighted Kappa (QWK).",
  },
  {
    id: "project-omega",
    title: "Neuro-Symbolic Equation Discovery (Project OMEGA)",
    question:
      "Can combining a neural Actor-Critic policy/value network with vectorized symbolic search and gradient-based constant fitting recover governing mathematical equations from noisy dynamical systems?",
    method:
      "Neuro-symbolic regression pipeline in Python, PyTorch, and C++/CUDA pairing a 2-layer Transformer Actor-Critic network, vectorized GPU Monte Carlo Tree Search (MCTS), L-BFGS constant optimization (" +
      'The Alchemist", a stack-based AST evaluator ("Iron Dome"), sensitivity filtering, and iterative residual peeling ("Protocol Zero"), targeting systems such as the Duffing oscillator.',
    state: "in-progress",
    stateLabel: "In progress",
    finding:
      "Pull verified recovery rate, error metric, or runtime benchmark from the latest projectOmega logs.",
  },
  {
    id: "av-survey",
    title: "Deep Learning Models for Autonomous Vehicles (Survey Paper)",
    question:
      "How are contemporary deep learning model families structured and applied across autonomous vehicle systems?",
    method:
      "Literature survey paper titled “A Comprehensive Survey of Deep Learning Models for Autonomous Vehicles,” co-authored with Surkanti Shiva Reddy at Vardhaman College of Engineering.",
    state: "completed",
    stateLabel: "Completed",
    finding: "Synthesis points and publication venue from the paper’s abstract/conclusion.",
  },
  {
    id: "xnu-linux-thermal",
    title: "Kernel Thermal Management: XNU to Linux Mapping",
    question:
      "How do Apple Silicon XNU thermal and power-scheduling mechanisms translate to controllable equivalents on Arch Linux?",
    method:
      "Comparative systems investigation examining XNU Quality of Service (QoS) core scheduling, App Nap, and Timer Coalescing alongside Linux cgroups and CPU governors.",
    state: "in-progress",
    stateLabel: "In progress",
    finding: "Early-stage working notes; no benchmark results finalized yet.",
  },
];
