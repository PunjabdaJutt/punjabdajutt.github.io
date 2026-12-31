export type MediaBlock =
  | {
      kind: "video-loop";
      src: string;
      poster: string;
      alt: string;
      fit?: "cover" | "contain";
    }
  | { kind: "youtube"; id: string; title: string }
  | {
      kind: "image";
      src: string;
      alt: string;
      credit?: string;
      fit?: "cover" | "contain";
    }
  | { kind: "pending"; note: string };

export type ApproachBlock = {
  heading: string;
  body: string;
  media?: MediaBlock;
  side?: { heading: string; body: string };
  fullWidth?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  flagship?: boolean;
  oneLiner: string;
  overview?: string;
  role: string;
  dates: string;
  context: string;
  hero: MediaBlock;
  problem: string;
  problemMedia?: MediaBlock;
  approach: ApproachBlock[];
  results: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "humanoid-grasping-thesis",
    title: "Passivity-Based Humanoid Grasping",
    flagship: true,
    oneLiner:
      "A white-box manipulation stack for the Unitree G1, taken from simulation to real hardware with a passivity-proven controller as the only finger actuator.",
    overview:
      "Built a dexterous-manipulation architecture (C++, ROS 2 and the Python Unitree SDK), applying a novel energy-based Port-Hamiltonian control system to the Unitree G1, producing impedance-control grasping that adapts to grab objects of any shape.",
    role: "MSc Thesis, University of Groningen",
    dates: "Apr 2026 – Sep 2026",
    context: "Netherlands. Unitree G1 + Inspire hand.",
    hero: {
      kind: "video-loop",
      src: "/media/video/thesis-grasp-loop.mp4",
      poster: "/media/photos/thesis-grasp-frame.jpg",
      alt: "Unitree G1 hand gripping a cylindrical object on a stool during a real grasp run",
      fit: "contain",
    },
    problem:
      "The problem we set out to solve: can a humanoid's manipulation behavior be represented in terms of energy, using a Port-Hamiltonian (PH) system, rather than through classical joint-space PID, and is that representation actually better where it matters? A PH model makes energy storage, dissipation, and power exchange explicit in the controller's own structure, so passivity (a formal stability and safety property) falls out automatically, instead of being tuned for after the fact and verified only empirically. We used this to design a mode-switching PH controller for the G1's underactuated Inspire hand and right arm: the same energy-shaping structure governs free-space reaching and in-contact force regulation, with the switch between the two staying provably passive end to end. The diagram below, from the ECC conference paper, shows that closed-loop structure.",
    problemMedia: {
      kind: "image",
      src: "/media/photos/thesis-problem-irregular-grip.jpg",
      alt: "Unitree G1 Inspire hand gripping an irregularly shaped foam object",
      fit: "cover",
    },
    approach: [
      {
        heading: "Scope",
        fullWidth: true,
        body: "Built the G1's software and safety stack from scratch (ROS 2 integration, Python Unitree SDK layer, safety systems), starting from the robot's base position-PID control. For the thesis: designed and validated on real hardware a Port-Hamiltonian control architecture letting the underactuated Inspire hand and right arm grasp unknown-shaped objects safely, bounding interaction energy rather than just tracking position.",
        side: {
          heading: "Modeling",
          body: "Parsed the G1's own URDF into a full kinematic tree to get forward kinematics and gravity terms consistent with Port-Hamiltonian multibody theory. Problem: the hand's 24 joints are mechanically coupled (mimic linkages) down to 12 independently actuated ones. Solved by treating the mimic coupling as an ideal workless constraint and deriving a reduced dynamic model directly from it, rather than hand-modeling an equivalent simplified hand.",
        },
      },
      {
        heading: "Control design",
        body: "uc = gc(q̄) − Kp·e − Kd·q̇c: gravity compensation plus a virtual spring-damper law, swapping in a contact-torque tracking term once force mode engages.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-ph-architecture-diagram.png",
          alt: "PH controller architecture: HAND12 position/force-mode law and virtual admittance driving the Inspire hand, and the Arm PH law driving the right arm over rt/arm_sdk",
          fit: "contain",
        },
      },
      {
        heading: "Sim-to-real control gap",
        fullWidth: true,
        body: "The real hand's firmware only accepts position commands, but the derived law is a torque law. A virtual-admittance stage renders the torque command into position and is proven passive in its own right; treating the position servo as an idealized perfect tracker, the combined system is proved input-to-state stable (ISS). This explains the small steady-state offset seen on hardware rather than leaving it unexplained. The arm takes torque directly, but still needed safety floors (a backup position controller, torque clipping) and a live waist-angle correction in its gravity term.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-isaac-sim-scene.jpg",
          alt: "Isaac Sim digital twin of the Unitree G1 holding a cylinder next to a bin on a table",
        },
      },
      {
        heading: "Kinematics and planning",
        body: "URDF-driven DH parameters, forward kinematics, 6D geometric Jacobians, and damped-least-squares inverse kinematics for both arms and the waist. Path planning runs in Isaac Sim and on hardware; the right arm uses direct torque control via Pinocchio gravity compensation plus PD impedance.",
      },
      {
        heading: "Simulation",
        body: "Isaac Sim / Isaac Lab (OpenUSD scenes, ArticulationCfg) and MuJoCo, with analysis tooling that checks the dissipation inequality and step response.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-isaac-sim-scene.jpg",
          alt: "Isaac Sim digital twin of the Unitree G1 holding a cylinder next to a bin on a table",
        },
      },
      {
        heading: "Perception",
        body: "RealSense D435i RGB-D, YOLO26 detection and masking, 3D localization into the base frame. LiDAR (Point-LIO SLAM) fused with depth for collision checking.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-perception-detection-overlay.png",
          alt: "RealSense RGB-D detection overlay showing a bounding box and localized grasp point on a cylindrical object",
        },
      },
      {
        heading: "Hardware bridging",
        body: "Unitree DDS and Modbus TCP, with Docker bridging the G1's Ubuntu 20.04 Jetson to an Ubuntu 24.04 / ROS 2 Jazzy host. Friction identified with slip tests on PLA cubes and cylinders (μ ≈ 0.34–0.5), then matched in simulation by sweeping 0.1–0.7.",
      },
      {
        heading: "Safety framework",
        body: "Staged bring-up (dry-run, hands-only, arm+hand), a 600 g force limit, a 1000 g sensor-fault gate, a runaway watchdog, and velocity caps.",
      },
      {
        heading: "Hardware validation",
        fullWidth: true,
        body: "Physical setup: the G1 mounted on a gantry test stand, right Inspire hand enabled for closed-loop grasp attempts on a cylindrical test object, arm held in a fixed pose under position-PD. The HAND12 control layer mode-switches between an impedance-style position law in free space and a force-regulating law once contact is made.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-hw-lab-setup-grasp.jpg",
          alt: "Unitree G1 on its gantry rig gripping a red cylindrical test object on a stool",
          fit: "contain",
        },
      },
      {
        heading: "Logged telemetry",
        fullWidth: true,
        body: "Arm joint tracking through the grasp sequence (shoulder pitch, elbow and wrist pitch), comparing the passivity-shaped controller (PH) against a position-PD baseline. Hold error stays close between the two across all three joints, showing the passivity-shaped law tracks about as tightly as the tuned PD baseline, but at a much lower control stiffness, while remaining stable. On the hand, the real grasp behavior matched the equilibrium predicted purely from the controller's own logged gains, not fitted after the fact. This shows the theoretical model and the real system agree.",
        media: {
          kind: "image",
          src: "/media/photos/thesis-arm-trajectory-tracking.png",
          alt: "Shoulder pitch, elbow, and wrist pitch trajectories comparing port-Hamiltonian (PH) and position-PD control during a grasp sequence, with hold-error annotations",
          fit: "contain",
        },
      },
    ],
    results: [
      "Passivity-based force-mode control achieved full four-finger contact on the real G1's right hand (18 Sept 2026).",
      "Finger contact forces regulated within the hand's safe operating limits by an admittance-based force controller, validated across repeated real-hardware grasp trials.",
      "80% grasp success rate across real-hardware trials.",
      "The impedance-mode controller let the fingers conform to and grasp objects of arbitrary shape, without needing a shape-specific grasp plan.",
      "Being written up as an ECC conference paper draft.",
    ],
    stack: [
      "ROS 2 Jazzy",
      "Isaac Sim / Isaac Lab",
      "MuJoCo",
      "Pinocchio",
      "Docker",
      "Python",
      "Unitree SDK",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/PunjabdaJutt" },
      {
        label: "Conference paper (PDF)",
        href: "/media/docs/port-hamiltonian-grasping-paper.pdf",
      },
    ],
  },
  {
    slug: "g1-vla-pick-and-place",
    title: "Hybrid Control of Language-Driven Dexterous Manipulation (VLA)",
    oneLiner:
      "Hybrid control for the Unitree G1: a Vision-Language-Action (VLA) front end turns a text prompt into a target, and inverse kinematics moves the arms to it. Port-Hamiltonian contact control is the next step. 29/30 first-try placements in MuJoCo.",
    role: "Research Assistant, University of Groningen (ENTEG)",
    dates: "Dec 2026 – Present",
    context: "MuJoCo 3.17 simulation of the Unitree G1 with Inspire hands. The target is the real G1 EDU Ultimate.",
    hero: {
      kind: "image",
      src: "/media/photos/vla-pipeline.gif",
      alt: "Animated pipeline window going through every stage of a pick-and-place run: VLM box, SAM outline, Cutie tracking through grasp and lift, then place, release and done",
      fit: "contain",
    },
    problem:
      "Situation: in my thesis the G1 could grasp safely, but I had to give it the target by hand every time. A robot in a factory needs to find an object from a plain instruction and put it in the right place. Task: build a pipeline, based on the DexGraspVLA paper, that reads a text prompt, finds the object in the cameras, picks it up and places it on a target spot. It has to work reliably, because its runs will be the training data for a learned policy.",
    approach: [
      {
        heading: "MuJoCo setup",
        fullWidth: true,
        body: "The scene runs in MuJoCo 3.17. It has the 29-joint Unitree G1 on a fixed base with 6-joint Inspire FTP hands, a table, a 6.5 cm cube and a white target spot. Three cameras watch the table: one in the head (RealSense), one at the side and one on the wrist. The joints use PD position control at about 31 Hz. I tuned the gains from step responses so they carry over to the real arm.",
        media: {
          kind: "image",
          src: "/media/photos/vla-place-3.png",
          alt: "MuJoCo scene of the Unitree G1 at a table with the green cube set down on the white target spot",
        },
      },
      {
        heading: "Perception from language",
        body: "Qwen2.5-VL-3B reads the prompt and draws a box around the object. SAM (ViT-H) turns the box into an exact outline, and the Cutie tracker follows that outline in each camera. The cube's 3D position comes from the tracked outlines. In a full run with these models, the cube was located to within 0.7 cm and placed 0.6 cm from the spot on the first try. The picture shows the VLM box in yellow and the SAM outline in green.",
        media: {
          kind: "image",
          src: "/media/photos/vla-window-05-sam.png",
          alt: "Pipeline window at the SAM stage: yellow VLM box and green SAM outline around the green cube in the head and side camera views, with the prompt 'put the green cube on the white spot'",
          fit: "contain",
        },
      },
      {
        heading: "Tracking through the grasp",
        body: "Cutie keeps tracking the cube in the head, side and wrist cameras while the hand closes. The red cross marks where the arm is aiming.",
        media: {
          kind: "image",
          src: "/media/photos/vla-window-07-grasp.png",
          alt: "Pipeline window at the grasp stage: Cutie's green outline tracking the cube in the head, side and wrist camera views",
          fit: "contain",
        },
      },
      {
        heading: "Full pipeline run",
        fullWidth: true,
        body: "One complete run with the real models, stage by stage: look → VLM → SAM → approach → grasp → lift → place → release → camera check → done. The cube was placed on the first try, 0.6 cm from the target spot.",
        media: {
          kind: "image",
          src: "/media/photos/vla-pipeline.gif",
          alt: "Animated pipeline window going through every stage of a pick-and-place run: VLM box, SAM outline, Cutie tracking through grasp and lift, then place, release and done",
          fit: "contain",
        },
      },
      {
        heading: "Grasping",
        body: "The right hand comes down over the cube and closes around it with a light push before lifting. I found the hand's grasp pose with a cross-entropy search.",
        media: {
          kind: "image",
          src: "/media/photos/vla-place-1.png",
          alt: "MuJoCo render of the Unitree G1's right hand closing around the green cube on the table",
        },
      },
      {
        heading: "Upper-body motion",
        body: "Damped-least-squares inverse kinematics moves the waist and both arms together, 17 joints in total.",
      },
      {
        heading: "Task state machine",
        body: "Approach → grasp → lift → place → release by opening slowly (following Kazemi et al.) → check the placement with the camera → retry, up to 3 attempts.",
        media: {
          kind: "image",
          src: "/media/photos/vla-place-2.png",
          alt: "MuJoCo render of the Unitree G1 holding the lifted green cube, about to carry it to the white target spot",
        },
      },
      {
        heading: "Placement",
        body: "The cube set down on the white target spot, 1.7 cm from its centre, on the first attempt.",
        media: {
          kind: "image",
          src: "/media/photos/vla-place-4.png",
          alt: "Close-up of the green cube resting on the white target spot",
        },
      },
      {
        heading: "Currently researching",
        fullWidth: true,
        body: "I am testing Unitree's real-arm gains on more runs, fixing the left hand rising 0.9 cm during the grasp, measuring how hard the grasp presses on the table, and writing a safety checklist for the real robot. I am also starting to train the action model, using the IK controller's motions as training data for a DexGraspVLA-style policy. Until that model is trained, the motion comes from IK and the state machine.",
      },
      {
        heading: "End goal",
        fullWidth: true,
        body: "Run the trained policy on the real Unitree G1 for whole-body grasping and picking of objects on a factory floor. After that, add the Port-Hamiltonian grasp controller from my thesis to the policy next to the IK. The robot would then keep the thesis's stability guarantee when it touches an object, instead of using plain PD position control as it does now.",
      },
    ],
    results: [
      "Tuning spots: first-try success went from 15/29 to 29/30 after four fixes. All 30 placed, with a median error of 1.5 cm.",
      "New spots it was never tuned on: 36/40 on the first try, 40/40 placed.",
      "End-to-end runs with the real models (VLM + SAM + Cutie): 4/4 placed on the first try, 1.1–2.8 cm from the spot.",
      "First test with Unitree's real-arm gains: 9/10 on the first try, 10/10 placed (single seed).",
    ],
    stack: [
      "MuJoCo",
      "Qwen2.5-VL",
      "SAM",
      "Cutie",
      "Inverse Kinematics",
      "Python",
    ],
    links: [{ label: "GitHub", href: "https://github.com/PunjabdaJutt" }],
  },
  {
    slug: "humanoid-swarm-rovers",
    title: "Humanoid Testing with Autonomous Swarm Rovers",
    oneLiner:
      "Autonomous swarm rovers interacting with and following a humanoid robot, extending the same sensing and control toolkit to multi-agent ground robots.",
    role: "Research Assistant, University of Groningen humanoid lab",
    dates: "2026",
    context: "Part of the same humanoid-lab robotics work as the thesis.",
    hero: {
      kind: "youtube",
      id: "yIGzrHpH3yY",
      title: "Humanoid testing with autonomous swarm rovers",
    },
    problem:
      "Developed autonomous tracking and perception demos for company visits to the lab, extending the humanoid lab's sensing and control toolkit beyond the thesis itself.",
    approach: [
      {
        heading: "Autonomous following",
        body: "Swarm rovers detect and track the humanoid and each other, demonstrating coordinated following behavior in the lab.",
      },
      {
        heading: "Autonomous handshaking and grasping",
        body: "A vision-based demo of the humanoid autonomously detecting a hand and performing an autonomous handshake and grasp.",
        media: {
          kind: "youtube",
          id: "C8PnN_p4V58",
          title: "Autonomous handshaking demo: vision and autonomous grasping",
        },
      },
    ],
    results: [],
    stack: ["ROS 2", "Python"],
    links: [
      { label: "GitHub", href: "https://github.com/PunjabdaJutt" },
      {
        label: "YouTube",
        href: "https://www.youtube.com/watch?v=yIGzrHpH3yY",
      },
      {
        label: "YouTube (handshaking demo)",
        href: "https://youtu.be/C8PnN_p4V58",
      },
    ],
  },
  {
    slug: "self-balancing-bike",
    title: "Self-Balancing Bike: PID and Funnel Control",
    oneLiner:
      "Funnel control for a second-relative-degree nonlinear system, with constrained-tracking analysis and real hardware under current control.",
    role: "Control Engineering Project",
    dates: "Apr – Jun 2025",
    context: "MATLAB/Simulink, real bike hardware.",
    hero: {
      kind: "youtube",
      id: "xbVRN4Pcwng",
      title: "Self-balancing bike: PID and funnel control",
    },
    problem:
      "Keep a bike upright and on a tracked path using funnel control (a constrained-tracking method that keeps the error inside a prescribed, shrinking funnel) rather than a conventional fixed-gain PID.",
    approach: [
      {
        heading: "Funnel control",
        body: "Funnel control for a second-relative-degree nonlinear system in MATLAB/Simulink, with constrained-tracking analysis, transient response, robustness, and funnel-boundary compliance.",
      },
      {
        heading: "Signal processing",
        body: "Basic Kalman filtering and high/low-pass filtering on the bike's sensor signals, feeding current control on the real motor.",
      },
    ],
    results: [],
    stack: ["MATLAB", "Simulink", "Funnel Control", "Kalman Filtering"],
    links: [
      { label: "YouTube", href: "https://www.youtube.com/watch?v=xbVRN4Pcwng" },
    ],
  },
  {
    slug: "differ-tokamak-divertor-control",
    title: "DIFFER: Advanced Divertor Control of Tokamak",
    oneLiner:
      "A MATLAB toolbox for nonlinear system identification and model-based stability analysis of fusion-reactor divertor control, delivered to DIFFER.",
    role: "Control Engineering Project, DIFFER (Dutch Institute for Fundamental Energy Research)",
    dates: "Sep 2025 – Feb 2026",
    context: "Fusion-reactor divertor control, delivered to DIFFER's GitLab.",
    hero: {
      kind: "image",
      src: "/media/photos/differ-institute-building.jpg",
      alt: "DIFFER (Dutch Institute for Fundamental Energy Research) building exterior",
    },
    problem:
      "Analyze and design stable control for the nonlinear, time-delayed dynamics of tokamak divertor heat and particle exhaust.",
    approach: [
      {
        heading: "System identification",
        body: "Nonlinear system identification and model-based analysis of fusion-reactor control dynamics, built into a reusable MATLAB toolbox.",
      },
      {
        heading: "Stability analysis",
        body: "Lur'e-form conversion, circle criterion and absolute stability analysis, Bode/Nyquist analysis, and Simulink validation under nonlinearity and time delay.",
        media: {
          kind: "image",
          src: "/media/photos/tokamak-jet-divertor.jpg",
          alt: "Sub-divertor structure of the Joint European Torus (JET) tokamak",
          credit:
            "X. Litaudon et al., \"Overview of the JET results in support to ITER,\" Nucl. Fusion 57 102001 (2017), fig. 10, CC BY 3.0, via Wikimedia Commons",
        },
      },
      {
        heading: "Delivery",
        body: "Delivered to DIFFER's GitLab with documentation for reuse by the group.",
      },
    ],
    results: [],
    stack: ["MATLAB", "Simulink", "System Identification", "Lur'e Systems"],
    links: [],
  },
  {
    slug: "precision-chopper-mpc",
    title: "Precision Chopper MPC",
    oneLiner:
      "Finite-horizon MPC for a satellite chopper blade, rejecting vibration and compensating hysteresis and thermal drift against calibrated reference loads.",
    role: "Coursework, OptoMechatronics",
    dates: "Feb 2025",
    context: "Satellite chopper blade, blackbody and deep-space reference calibration.",
    hero: {
      kind: "image",
      src: "/media/photos/chopper-mirror-strut-assembly.jpg",
      alt: "Strut-mounted mirror and reference-mirror assembly used in the chopper calibration rig",
    },
    problem:
      "Control a satellite chopper blade precisely enough to calibrate against blackbody and deep-space reference loads, despite vibration, hysteresis, and thermal drift in the piezo actuator.",
    approach: [
      {
        heading: "Model-predictive control",
        body: "Finite-horizon MPC for vibration rejection, hysteresis compensation, and thermal and piezo-actuator compensation.",
      },
      {
        heading: "Calibration",
        body: "Current-loop design and filters, calibrated against blackbody and deep-space reference loads.",
      },
    ],
    results: [],
    stack: ["MATLAB", "Model Predictive Control", "Piezo Actuation"],
    links: [],
  },
  {
    slug: "everest-biochem-ribbon-blender",
    title: "Everest Biochem: Ribbon Blender Commissioning & Supply Chain",
    oneLiner:
      "Procurement, mechanical design validation, and commissioning of a 2-ton twin-screw ribbon blender that put a sizing-agent product line into production.",
    role: "Junior Supply Chain Manager / Business Developer, Everest Biochem",
    dates: "Mar 2023 – Jul 2024",
    context: "Lahore, Pakistan. Industrial chemical manufacturing.",
    hero: {
      kind: "pending",
      note: "No usable photo on hand for this role yet.",
    },
    problem:
      "Bring a 2-ton twin-screw ribbon blender from procurement through safe, validated commissioning so it could put a sizing-agent product line into production.",
    approach: [
      {
        heading: "Mechanical design & validation",
        body: "Developed mechanical concept designs for the blender equipment and supported design validation with ANSYS ahead of commissioning.",
      },
      {
        heading: "Procurement & commissioning",
        body: "Managed procurement and supplier coordination, then commissioning and operation of the blender; prepared procurement, commissioning, operating, safety, and process documentation (SAP, MS Office).",
      },
      {
        heading: "Safety & process systems",
        body: "Developed safe-management procedures for material handling, packaging, and storage. Built a requirements-engineering workflow and a lab procedure for product testing, including test planning, method development, execution, and reporting against IQ/OQ/PQ qualification principles.",
      },
      {
        heading: "Quality & continuous improvement",
        body: "Applied Ishikawa and DMAIC methods for root-cause and improvement work, and ran Lean Six Sigma Green Belt activities (including MSA/Gage R&R) for the company. Also conducted market research for the textile industry.",
      },
    ],
    results: [
      "Commissioned equipment supported a sizing-agent product line generating approximately PKR 5 million in monthly revenue.",
    ],
    stack: [
      "Supply Chain Management",
      "ANSYS",
      "SAP",
      "Lean Six Sigma (Green Belt)",
      "DMAIC",
      "IQ/OQ/PQ",
      "Requirements Engineering",
    ],
    links: [],
  },
  {
    slug: "switching-hybrid-observer",
    title: "Switching Hybrid Observer with Event-Based Sensing",
    oneLiner:
      "A self-directed demonstrator comparing fixed-gain, switching, and event-based (spike-driven) state observers on a Lur'e-type nonlinear plant, with a numerically verified common-Lyapunov stability certificate.",
    role: "Self-Directed Project",
    dates: "Dec 2026",
    context:
      "Built independently to explore hybrid and neuromorphic-style state estimation, inspired by published research directions in switching/hybrid observers for event-based sensing. No lab or supervisor affiliation.",
    hero: {
      kind: "image",
      src: "/media/photos/switching-observer-tracking.png",
      alt: "Tracking comparison of fixed-gain, switching, and event-based observers against the true plant state",
      fit: "contain",
    },
    problem:
      "For a Lur'e-type nonlinear plant (sector-bounded nonlinearity, the same form used in the DIFFER divertor-control work), can a hybrid observer that switches from a high-gain to a low-gain mode once the error is small match a fixed-high-gain observer's convergence speed while rejecting far more steady-state noise? And separately, how little event-based ('neuromorphic-style') sensing (spikes rather than continuous samples) does an observer need to still track the state well?",
    approach: [
      {
        heading: "Plant and sensing",
        body: "A Lur'e plant with a sector-bounded nonlinearity, sensed either continuously or through a send-on-delta / integrate-and-fire spike encoder that models event-based sensing as state jumps rather than fixed-rate samples.",
      },
      {
        heading: "Four observer variants",
        body: "A continuous high-gain baseline, a hysteresis-switching hybrid observer (gain drops once the error is small), and event-based versions of each driven by the spike encoder: four variants in total, compared head-to-head.",
        media: {
          kind: "image",
          src: "/media/photos/switching-observer-tracking.png",
          alt: "Tracking comparison of fixed-gain, switching, and event-based observers against the true plant state",
          fit: "contain",
        },
      },
      {
        heading: "Stability certificate",
        body: "A common-quadratic-Lyapunov certificate, numerically verified across both switching modes and the jump at the switch itself. It uses the same dissipation-inequality argument as the port-Hamiltonian grasp controller in the thesis, applied here to a switched system rather than a continuous one.",
        media: {
          kind: "image",
          src: "/media/photos/switching-observer-lyapunov.png",
          alt: "Numerical verification of the common-quadratic-Lyapunov certificate across both observer modes and the switching jump",
          fit: "contain",
        },
      },
      {
        heading: "Debugging note",
        body: "The first version switched gain on the raw noisy residual, which caused chattering back to high gain under noise. Fixed by switching on an exponentially smoothed residual instead.",
      },
      {
        heading: "Honest limitations",
        fullWidth: true,
        body: "The plant's nonlinearity is assumed known to the observer, the spike encoder is noise-free and idealized, and the Lyapunov certificate is checked numerically rather than proved via a formal SOS (sum-of-squares) program. A MATLAB/Simulink companion script is included but untested, since no MATLAB was available while building this.",
      },
    ],
    results: [
      "The switching observer matched the fixed-high-gain baseline's convergence speed while cutting steady-state noise error roughly 5–10x.",
      "At high noise levels, the switching observer was the only variant that still converged. The fixed-gain baseline never settled.",
      "The event-based (spike) variant tracked the true state well from roughly 3 Hz of sparse spike events, versus 1000 Hz of continuous sampling for the baseline.",
    ],
    stack: ["Python", "NumPy", "SciPy", "Matplotlib", "Lyapunov Stability", "Lur'e Systems"],
    links: [{ label: "GitHub", href: "https://github.com/PunjabdaJutt" }],
  },
  {
    slug: "airline-operational-continuity",
    title: "Airline Operational Continuity",
    oneLiner:
      "A systems-engineering V-model for keeping airline operations continuous through major disruptions, from requirements through verification and validation.",
    role: "Systems Engineering Project, GENESYS",
    dates: "Apr – Jun 2025",
    context: "Disruption scenarios: war, Icelandic volcanic airspace closure.",
    hero: {
      kind: "image",
      src: "/media/photos/systems-engineering-v-model.jpg",
      alt: "The systems-engineering V-model: requirements and design decomposition on the left, verification and validation on the right",
      credit: "V-model diagram, public domain, via Wikimedia Commons",
      fit: "contain",
    },
    problem:
      "Design a systems-engineering approach for airline continuity under major disruption scenarios such as war or volcanic airspace closure.",
    approach: [
      {
        heading: "V-model",
        body: "Requirements traceability, functional decomposition, and architecture definition in GENESYS.",
      },
      {
        heading: "Verification and validation",
        body: "Verification and validation plans built against the decomposed architecture.",
      },
    ],
    results: [],
    stack: ["Systems Engineering", "GENESYS", "V-Model"],
    links: [],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const person = {
  name: "Ammar Ahmed",
  roles: [
    "Control & Robotics Engineer",
    "Sim-to-Real Specialist",
    "Port-Hamiltonian Control",
  ],
  summary:
    "I'm a control engineer who ships on hardware. My work takes nonlinear control (proofs, not just tuned gains) from projects in both Isaac Sim and MuJoCo onto real humanoid robots, for dexterous manipulation.",
  heroImage: "/media/photos/hero-thesis-defence-presenting.jpg",
  email: "ammar.akhlaqahmed1@gmail.com",
  github: "https://github.com/PunjabdaJutt",
  youtube: "https://www.youtube.com/@ammarahmed7706",
  linkedin: "https://www.linkedin.com/in/ammar-akhlaq-ahmed/",
  resumeHref: "/media/docs/ammar-ahmed-cv.pdf",
  personalNote:
    "Beyond the lab, I enjoy talking to people, discovering new paradigms, and travelling.",
};

export type CurrentRole = {
  title: string;
  institution: string;
  dates: string;
  detail: string;
  image: MediaBlock;
  projectSlug?: string;
};

export const currentRole: CurrentRole = {
  title: "Research Assistant",
  institution: "University of Groningen, ENTEG",
  dates: "Sep 2026 – Present",
  detail:
    "Continuing to manage and consult the project's technicians alongside the Bachelor's students already supervised on the robot stack: advising on robot functionality, use cases, and the movement limitations of the hardware, helping repair and redeploy the robot's software stack across devices, and providing professors with requirements-engineering input on the platform.",
  image: {
    kind: "image",
    src: "/media/photos/enteg-lab-team-g1-tshirt.jpg",
    alt: "Research team at ENTEG, University of Groningen, dressing the Unitree G1 humanoid in a Rijksuniversiteit Groningen t-shirt",
  },
  projectSlug: "g1-vla-pick-and-place",
};

export type EducationEntry = {
  institution: string;
  degree: string;
  dates: string;
  detail: string;
  image?: {
    src: string;
    alt: string;
    credit?: string;
    fit?: "cover" | "contain";
  };
};

export const education: EducationEntry[] = [
  {
    institution: "University of Groningen",
    degree: "MSc Applied Mathematics: Systems & Control",
    dates: "Sep 2024 – Nov 2026 (expected)",
    detail:
      "Nonlinear control, robust control, model reduction, data and model identification, digital twins, and humanoid robotics.",
    image: {
      src: "/media/photos/campus-groningen-academy-building.jpg",
      alt: "University of Groningen, Academy Building",
      fit: "contain",
    },
  },
  {
    institution: "Forman Christian College",
    degree: "BSc Mathematics",
    dates: "Sep 2018 – Apr 2023",
    detail:
      "Partial differential equations, topology and metric spaces, mechanics, waves and vibrations, vector analysis, group theory.",
    image: {
      src: "/media/photos/campus-forman-christian-college.webp",
      alt: "Forman Christian College, Lahore, main academic building",
      credit: "Photo: facebook.com/jjkhan.photography",
    },
  },
];

export type SkillCategory = {
  title: string;
  icon: "control" | "robot" | "simulation" | "perception" | "systems" | "tools";
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Control Engineering",
    icon: "control",
    items: [
      "Nonlinear & Robust Control",
      "Port-Hamiltonian Systems",
      "Passivity-Based Control (IDA-PBC)",
      "Lyapunov Stability",
      "Funnel Control",
    ],
  },
  {
    title: "Robotics",
    icon: "robot",
    items: [
      "ROS 2 (Jazzy)",
      "URDF Modelling",
      "Forward / Inverse Kinematics",
      "Geometric Jacobians",
      "Sim-to-Real Transfer",
      "Dexterous Manipulation",
    ],
  },
  {
    title: "Simulation",
    icon: "simulation",
    items: ["Isaac Sim / Isaac Lab", "MuJoCo", "Pinocchio", "RViz2"],
  },
  {
    title: "Perception & Sensing",
    icon: "perception",
    items: [
      "RealSense RGB-D",
      "YOLO Object Detection",
      "LiDAR SLAM (Point-LIO)",
      "Sensor Fusion",
    ],
  },
  {
    title: "Systems Engineering",
    icon: "systems",
    items: ["V-Model", "GENESYS", "Verification & Validation", "System Identification"],
  },
  {
    title: "Math & Tools",
    icon: "tools",
    items: ["MATLAB / Simulink", "Python (NumPy, pandas)", "Git / GitHub", "Docker"],
  },
];

export type SoftwareTool = {
  name: string;
  logo: string;
};

export const softwareTools: SoftwareTool[] = [
  { name: "Python", logo: "/media/logos/python.svg" },
  { name: "MATLAB / Simulink", logo: "/media/logos/matlab.svg" },
  { name: "ROS 2", logo: "/media/logos/ros.svg" },
  { name: "VS Code", logo: "/media/logos/vscode.svg" },
  { name: "Git", logo: "/media/logos/git.svg" },
  { name: "GitHub", logo: "/media/logos/github.svg" },
  { name: "Docker", logo: "/media/logos/docker.svg" },
  { name: "Ubuntu", logo: "/media/logos/ubuntu.svg" },
  { name: "NVIDIA Isaac Sim", logo: "/media/logos/nvidia.svg" },
  { name: "C++", logo: "/media/logos/cpp.svg" },
  { name: "LaTeX", logo: "/media/logos/latex.svg" },
  { name: "Obsidian", logo: "/media/logos/obsidian.svg" },
];
