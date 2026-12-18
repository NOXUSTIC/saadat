// Single source for all portfolio content. Edit here; the pages read from it.

export const profile = {
  name: "Saadat S. Rahman",
  role: "Embedded Systems · PCB Design · Robotics",
  tagline:
    "I design robots end to end: schematics and multi-layer PCBs, bare-metal firmware, mechanical CAD, and the simulations that prove it all works before it is built.",
  email: "saadatsrahman@gmail.com",
  github: "https://github.com/NOXUSTIC",
  linkedin: "https://www.linkedin.com/in/saadat-s-rahman-7634a1277",
  company: "https://www.botengineersbd.com/",
  cv: "/cv/Saadat_S_Rahman_CV.pdf",
  location: "Dhaka, Bangladesh",
};

export const stats = [
  { value: "3", label: "Products launched at BOT Engineers" },
  { value: "7th", label: "University Rover Challenge 2026 (Mongol-Tori)" },
  { value: "2×", label: "Line follower champion" },
  { value: "2022", label: "Building competition robots since" },
];

export type Link = { label: string; url: string };

export type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  image?: string;
  summary: string;
  points: string[];
  tags: string[];
  links: Link[];
};

export const featuredProjects: Project[] = [
  {
    id: "bot-gyro",
    title: "BOT Gyro",
    kind: "Commercial product · 6-axis IMU",
    year: "2026",
    image: "/images/bot-gyro.webp",
    summary:
      "Automotive-grade 6-axis IMU module with an open-source, dependency-free driver library.",
    points: [
      "Identical I2C and SPI APIs for Arduino, ESP32, RP2040, STM32 and Teensy",
      "Bias calibration, adaptive Kalman filter and drift-free pitch/roll",
      "Watchdog re-initialises the sensor after wiring faults or brown-outs",
    ],
    tags: ["PCB Design", "C++", "Kalman Filter", "I2C / SPI"],
    links: [
      { label: "Product", url: "https://www.botengineersbd.com/products/bot-gyro" },
      { label: "Code", url: "https://github.com/NOXUSTIC/BOTGyro" },
    ],
  },
  {
    id: "bot-sense",
    title: "BOT Sense",
    kind: "Commercial product · 14-ch line sensor",
    year: "2026",
    image: "/images/bot-sense.webp",
    summary:
      "Curved 14-channel IR line sensor array read through a single ADC pin via an on-board 16:1 analog multiplexer.",
    points: [
      "Works at 5 V or 3.3 V logic: Arduino, ESP32, STM32",
      "Example firmware with sweep calibration and a weighted line position ready for PID",
      "Sold with cash-on-delivery through the BOT Engineers website",
    ],
    tags: ["PCB Design", "Analog Mux", "Arduino", "PID"],
    links: [
      { label: "Product", url: "https://www.botengineersbd.com/products/bot-sense" },
      { label: "Code", url: "https://github.com/NOXUSTIC/BOTSense" },
    ],
  },
  {
    id: "bot-twindrive",
    title: "BOT TwinDrive",
    kind: "Commercial product · drive module",
    year: "2026",
    image: "/images/bot-twindrive.webp",
    summary:
      "Single-motor, dual-wheel drive for line followers: an 11:13 gear stage from one 16GA 800 RPM motor.",
    points: [
      "One motor drives both wheels through a single 1.18:1 gear stage",
      "Published speed and torque figures so builders can size it for their robot",
    ],
    tags: ["Mechanical Design", "Gear Trains", "3D Printing"],
    links: [{ label: "Product", url: "https://www.botengineersbd.com/products/bot-twindrive" }],
  },
  {
    id: "robotracer",
    title: "RoboTracer",
    kind: "All Japan Micromouse Contest robot",
    year: "2026 – now",
    image: "/images/robotracer.webp",
    summary:
      "High-speed line-tracing robot: STM32H7 controller board, curved 16-sensor board, bare-metal firmware, CadQuery chassis and course simulation.",
    points: [
      "80 × 70 mm 4-layer controller on an STM32H7A3 (Cortex-M7) with two DRV8871 motor drivers, encoders, suction-fan driver and LSM6DSR IMU",
      "Schematic and layout generated from Python with the KiCad API; ERC/DRC clean",
      "Bare-metal CMSIS firmware tested in software-in-the-loop against a rule-accurate course simulation",
    ],
    tags: ["STM32H7", "KiCad + Python", "4-Layer PCB", "Embedded C", "CadQuery"],
    links: [
      { label: "Code", url: "https://github.com/NOXUSTIC/RoboTracer" },
      { label: "3D model", url: "/3d-models/robotracer" },
    ],
  },
  {
    id: "smart-glasses",
    title: "VISION Smart Glasses",
    kind: "Wearable camera + AI assistant",
    year: "2026 – now",
    image: "/images/smart-glasses.webp",
    summary:
      "Camera smart glasses built from chips, not modules: an ESP32-S3 on an 84 × 14 mm 6-layer board hidden in the temple of a clear browline frame.",
    points: [
      "OV5640 camera, I2S mic and speaker, IMU, microSD and a 250 mAh battery (about 47 min of recording)",
      "Hold the button to ask: photo and voice go to an AI relay and the answer plays back through the speaker",
      "Privacy LED is wired to the camera rail, so it cannot be turned off while the camera is powered",
      "Frame in CadQuery, fitted against a real head scan; firmware tested on a virtual board built from the PCB netlist",
    ],
    tags: ["ESP32-S3", "6-Layer PCB", "Chip-level design", "CadQuery", "ngspice"],
    links: [
      { label: "PCB", url: "/pcb-designs/smart-glasses" },
      { label: "3D model", url: "/3d-models/smart-glasses" },
    ],
  },
  {
    id: "mochi",
    title: "Mochi",
    kind: "Wi-Fi desk robot + companion app",
    year: "2026",
    image: "/images/mochi.webp",
    summary:
      "ESP32-C3 desk robot with an animated OLED face, a web app served by the robot, and a native Android app.",
    points: [
      "Live screen mirroring, Spotify with synced lyrics, phone notifications and weather",
      "Phone link encrypted with X25519, AES and HMAC",
      "Signed over-the-air firmware and app updates",
    ],
    tags: ["ESP32-C3", "C++", "Android (Java)", "Cryptography", "OTA"],
    links: [{ label: "Releases", url: "https://github.com/NOXUSTIC/mochi-updates" }],
  },
  {
    id: "fan-timer",
    title: "Smart Fan Timer",
    kind: "Analog timer + ESP32 IoT board",
    year: "2026",
    image: "/images/fan-timer-iot.webp",
    summary:
      "NE555 + CD4017 relay timer (120 s ON / 80 s OFF, adjustable 43 s to 7.6 min) switching a 5 A fan load.",
    points: [
      "Single-sided home-etch version and a 2-layer ESP32 Wi-Fi version",
      "The timer keeps running on its own if the ESP32 fails",
      "Electro-thermal SPICE simulation of timing and part temperatures",
    ],
    tags: ["KiCad", "NE555 / CD4017", "ESP32", "ngspice"],
    links: [{ label: "PCB", url: "/pcb-designs/fan-timer-iot" }],
  },
  {
    id: "cat-feeder",
    title: "Smart Cat Feeding Station",
    kind: "IoT appliance",
    year: "2026",
    image: "/images/cat-feeder.webp",
    summary:
      "ESP32-S3 feeder that identifies each cat by RFID and portions food by weight.",
    points: [
      "VL53L0X time-of-flight presence detection, HX711 load cells, NEMA17 auger",
      "Parametric CadQuery enclosure with laser-cut and hardboard cut files",
    ],
    tags: ["ESP32-S3", "CadQuery", "Load Cells", "RFID", "Laser Cutting"],
    links: [{ label: "Code + CAD", url: "https://github.com/NOXUSTIC/smart-cat-feeder" }],
  },
  {
    id: "spiral",
    title: "SPIRAL",
    kind: "Autonomous table-cleaning robot",
    year: "2026",
    summary:
      "ESP32 robot that maps a table with IR sensors and wheel encoders, then cleans it in a spiral or zigzag.",
    points: [
      "Ultrasonic obstacle stop and edge detection",
      "IR calibration saved to flash, two-button OLED menu",
    ],
    tags: ["ESP32", "C++", "Encoders", "Sensor Calibration"],
    links: [{ label: "Code", url: "https://github.com/NOXUSTIC/461-SPIRAL" }],
  },
];

export const softwareProjects: Project[] = [
  {
    id: "proact-finance",
    title: "ProAct Finance",
    kind: "Full-stack + LLM",
    year: "2026",
    summary:
      "Finance app with a fine-tuned LLM assistant, where a deterministic engine computes every figure the model reports.",
    points: ["Row-level security and a hash-chained audit log"],
    tags: ["React", "Supabase", "PostgreSQL", "LLM Fine-Tuning"],
    links: [{ label: "Code", url: "https://github.com/NOXUSTIC/FINTECH" }],
  },
  {
    id: "worknest",
    title: "WorkNest",
    kind: "Course project",
    year: "2025",
    summary: "Built the full backend: REST APIs, authentication and role-based access.",
    points: [],
    tags: ["Node.js", "Express", "MongoDB"],
    links: [{ label: "Code", url: "https://github.com/NOXUSTIC/WorkNest_Main" }],
  },
  {
    id: "relief-link",
    title: "Relief Link",
    kind: "Course project",
    year: "2025",
    summary: "Disaster-relief coordination platform.",
    points: [],
    tags: ["React", "Node.js"],
    links: [{ label: "Live", url: "https://relief-link-beta.vercel.app/" }],
  },
  {
    id: "tripti",
    title: "Tripti Token Hub",
    kind: "Course project",
    year: "2025",
    summary: "Token management platform.",
    points: [],
    tags: ["React", "TypeScript"],
    links: [
      { label: "Live", url: "https://tripti-token-hub.vercel.app/" },
      { label: "Code", url: "https://github.com/NOXUSTIC/tripti-token-hub" },
    ],
  },
  {
    id: "codsoft",
    title: "5 ML Models (CodSoft)",
    kind: "Internship",
    year: "2025",
    summary:
      "Fraud detection, churn prediction, spam filtering, movie-genre classification and LSTM handwritten-text generation.",
    points: [],
    tags: ["Python", "scikit-learn", "PyTorch", "XGBoost"],
    links: [{ label: "Code", url: "https://github.com/NOXUSTIC/CODSOFT" }],
  },
];

export const research = {
  title: "BANSHEE",
  subtitle: "Benchmarking, Detecting, and Explaining Multimodal Disinformation in Bengali Photocards",
  context: "Undergraduate thesis · BRAC University · 2026",
  points: [
    "Seven-class multimodal classifier trained on 29,902 images and 56,452 text samples",
    "Text branch (EasyOCR + BanglaBERT) fused with an image branch (ResNet), explained with Grad-CAM and LIME",
  ],
  metrics: [
    { value: "87.14%", label: "accuracy on unseen photocards" },
    { value: "0.977", label: "ROC-AUC" },
    { value: "+8.5 pts", label: "over best image-only model" },
  ],
};

export const experience = [
  {
    role: "Technical Lead",
    org: "BOT Engineers",
    url: "https://www.botengineersbd.com/",
    period: "Oct 2025 – Present",
    points: [
      "Own the technical roadmap for the company's mechatronics products, from concept through prototyping to commercial launch",
      "Designed and launched the in-house product line for robot builders: BOT Gyro, BOT Sense and BOT TwinDrive",
      "Set the engineering standards for CAD, PCB and mechanical design",
    ],
  },
  {
    role: "Mechatronics Engineer",
    org: "BOT Engineers",
    url: "https://www.botengineersbd.com/",
    period: "Mar 2025 – Sep 2025",
    points: [
      "Delivered a cloud-connected smart weight box for FitInc (Japan): load-cell data over MQTT to AWS with a Node.js / Next.js dashboard",
    ],
  },
  {
    role: "Senior Member, Electronics & Circuits",
    org: "Mongol-Tori, BRAC University Mars Rover Team",
    period: "Dec 2022 – 2026",
    points: [
      "Designed the rover's dual BTS7960B motor driver board (12–24 V input, 43 A peak) with thermal management and protection",
      "Designed the rover's 3.3 V voltage regulator board",
    ],
  },
  {
    role: "Assistant Director, Research & Project Management",
    org: "Robotics Club of BRAC University",
    period: "May 2025 – Mar 2026",
    points: ["Ran the club's research projects and mentored junior members in PCB design, firmware and systems integration"],
  },
  {
    role: "Machine Learning Intern",
    org: "CodSoft (remote)",
    url: "https://www.codsoft.in/",
    period: "Apr 2025 – May 2025",
    points: ["Built five ML models in Python with scikit-learn and PyTorch"],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "BRAC University, Dhaka",
  period: "Expected Jan 2027",
};

export const awards = [
  { title: "University Rover Challenge (Mars Society, USA)", detail: "7th 2026 · 8th 2025 · 21st 2024", team: "with Mongol-Tori" },
  { title: "Line Follower Robot Competition", detail: "Champion, Tech Spectra 2023 & 2024" },
  { title: "Line Follower Robot Competition", detail: "Runner-up, Traction Omniverse 2022" },
  { title: "MindSparks Project Showcase", detail: "Champion 2023" },
];

export const skillCategories = [
  {
    title: "Embedded Systems & Firmware",
    skills: ["STM32 (H7, F4)", "ESP32 / ESP32-S3 / C3", "ATmega / Arduino", "Raspberry Pi", "Embedded C / C++", "Bare-metal CMSIS", "UART · SPI · I2C", "PWM · ADC · Encoders", "PID control", "Kalman filtering", "OTA updates", "IoT / MQTT"],
  },
  {
    title: "PCB Design & Electronics",
    skills: ["KiCad (+ Python API)", "Altium Designer", "EasyEDA", "2-, 4- and 6-layer layout", "Power electronics", "Motor drivers", "Sensor integration", "SPICE (ngspice)", "Freerouting", "Gerber / BOM / CPL for JLC & PCBWay"],
  },
  {
    title: "Mechanical Design",
    skills: ["Fusion 360", "SolidWorks", "CadQuery (parametric Python CAD)", "FEA", "Gear trains", "3D printing (Bambu P2S)", "Laser cutting"],
  },
  {
    title: "Simulation & Verification",
    skills: ["Software-in-the-loop tests", "Course / physics simulation", "Electro-thermal SPICE", "MATLAB / Simulink", "Verilog + Icarus", "Automated ERC / DRC"],
  },
  {
    title: "Machine Learning & Vision",
    skills: ["PyTorch", "scikit-learn", "NumPy / Pandas", "XGBoost", "LSTM", "ResNet / U-Net", "BanglaBERT", "Multimodal fusion", "Grad-CAM / LIME", "LLM fine-tuning"],
  },
  {
    title: "Software & Cloud",
    skills: ["Python", "C / C++", "TypeScript", "React / Next.js", "Node.js / Express", "PostgreSQL / Supabase", "MongoDB", "AWS", "Docker", "Git / GitHub Actions"],
  },
];

export const workflow = [
  { step: "01", title: "Spec & architecture", text: "Requirements, part selection and power budget, checked against datasheets before anything is drawn." },
  { step: "02", title: "Schematic → PCB", text: "KiCad, often generated from Python scripts, with automated ERC/DRC and parity checks." },
  { step: "03", title: "Simulate first", text: "SPICE for analog and thermal behaviour; software-in-the-loop for firmware against a simulated robot." },
  { step: "04", title: "Mechanics", text: "Parametric CAD in CadQuery or Fusion 360, interference checks, then printed on a Bambu P2S or laser-cut." },
  { step: "05", title: "Firmware & ship", text: "Bare-metal or Arduino firmware, fab packages for JLC / PCBWay, docs and open-source examples." },
];

export type Video = { src: string; poster?: string; title: string; caption?: string };

export type PCB = {
  id: string;
  title: string;
  category: "robotics" | "iot" | "power";
  image: string;
  gallery?: string[];
  description: string;
  specs: { label: string; value: string }[];
  details: string;
  links?: Link[];
  video?: Video;
};

export const pcbDesigns: PCB[] = [
  {
    id: "robotracer-mother",
    title: "RoboTracer Controller Board",
    category: "robotics",
    image: "/images/robotracer-mother.webp",
    gallery: ["/images/robotracer-mother-top.webp"],
    description: "4-layer STM32H7A3 controller for an All Japan Micromouse Contest RoboTracer.",
    specs: [
      { label: "MCU", value: "STM32H7A3ZIT6Q (Cortex-M7), direct SMPS supply" },
      { label: "Stack-up", value: "4-layer, 80 × 70 mm" },
      { label: "Drive", value: "2 × DRV8871, encoders, brushed fan driver" },
      { label: "Power", value: "2S LiPo, P-FET switch, TPS54202 5 V buck" },
      { label: "Extras", value: "LSM6DSR IMU on SPI, CH340C USB with auto-boot" },
    ],
    details:
      "Schematic and layout are generated from Python scripts with the KiCad API, routed with Freerouting, then finished with scripted GND stitching. ERC, DRC and schematic parity are all clean, and a PCBWay order package (Gerbers, BOM with MPNs, CPL) is ready.",
    links: [{ label: "GitHub", url: "https://github.com/NOXUSTIC/RoboTracer" }],
  },
  {
    id: "robotracer-sensor",
    title: "RoboTracer Sensor Board",
    category: "robotics",
    image: "/images/robotracer-sensor.webp",
    description: "Curved crescent board with 14 line and 2 marker phototransistor channels.",
    specs: [
      { label: "Sensors", value: "16 × PT19-21B / IR19-21C" },
      { label: "Link", value: "30-pin 0.5 mm FFC to the controller" },
    ],
    details:
      "The board's geometry feeds straight into the course simulation, so sensor spacing was tuned against rule-accurate courses and markers before ordering.",
    links: [{ label: "GitHub", url: "https://github.com/NOXUSTIC/RoboTracer" }],
  },
  {
    id: "fury-main",
    title: "FURY Line Follower Main Board",
    category: "robotics",
    image: "/images/fury-main.webp",
    gallery: ["/images/fury-main-assembly.webp"],
    description: "ATmega328P main board with USB-C, a 1.44\" TFT and a cut-out for the suction fan.",
    specs: [
      { label: "MCU", value: "ATmega328P, CH340C USB-C" },
      { label: "Drive", value: "TB6612 for 12 V N20 motors, brushless fan ESC" },
      { label: "IMU", value: "LSM6DSR" },
      { label: "Display", value: "1.44\" 128 × 128 ST7735 TFT" },
    ],
    details:
      "Version 2 of my competition line follower. Motor-bracket and fan-frame zones are enforced as rule areas, so parts and tracks can never land where the mechanics need space.",
  },
  {
    id: "fury-sensor",
    title: "FURY-16 Sensor Bar",
    category: "robotics",
    image: "/images/fury-sensor.webp",
    description: "Swept-wing 16-channel TCRT5000 sensor bar multiplexed to a single ADC pin.",
    specs: [
      { label: "Sensors", value: "16 × TCRT5000" },
      { label: "Mux", value: "CD74HC4067, 10-pin FFC" },
      { label: "Size", value: "140 × 40 mm, 110 mm arc" },
    ],
    details: "Pairs with the FURY main board. DRC and ERC clean, fab files ready for JLCPCB.",
  },
  {
    id: "bot-sense",
    title: "BOT Sense",
    category: "robotics",
    image: "/images/bot-sense-2.webp",
    description: "Production 14-channel IR line sensor sold by BOT Engineers.",
    specs: [
      { label: "Channels", value: "14 IR pairs → 1 ADC pin" },
      { label: "Logic", value: "5 V or 3.3 V" },
    ],
    details: "Designed for builders: one analog pin and four select lines are all it needs, with example firmware for PID line following.",
    links: [
      { label: "Product", url: "https://www.botengineersbd.com/products/bot-sense" },
      { label: "GitHub", url: "https://github.com/NOXUSTIC/BOTSense" },
    ],
  },
  {
    id: "smart-glasses",
    title: "VISION Smart Glasses Board",
    category: "iot",
    image: "/images/smart-glasses-pcb.webp",
    gallery: ["/images/smart-glasses-pcb-top.webp", "/images/smart-glasses-explode.webp", "/images/smart-glasses-sim.webp"],
    description: "84 × 14 mm 6-layer ESP32-S3 board that fits inside the temple of a pair of glasses.",
    specs: [
      { label: "SoC", value: "ESP32-S3R8 (QFN56) with 16 MB flash, chip-level, no modules" },
      { label: "Stack-up", value: "6-layer, 0.8 mm, two GND planes" },
      { label: "Camera", value: "OV5640 on FPC, own 2.8 V / 1.5 V rails" },
      { label: "Audio", value: "ICS-43434 I2S mic, MAX98357A amp + speaker" },
      { label: "Power", value: "250 mAh LiPo, MCP73831 charger, LC709203F fuel gauge, USB-C" },
      { label: "Radio", value: "MHF4 connector to a flex antenna in the temple" },
    ],
    details:
      "Every part sits on one long, thin board so the electronics vanish into the temple. Power-path, camera switch and battery-life behaviour were simulated in ngspice before layout, and the firmware runs on a virtual board generated from the routed netlist (12/12 checks, plus fault injection), with 169 pin assignments cross-checked against the PCB.",
    links: [{ label: "3D model", url: "/3d-models/smart-glasses" }],
    video: {
      src: "/videos/vision-reveal.mp4",
      poster: "/images/vision-reveal-poster.webp",
      title: "Reveal video",
      caption: "27-second reveal rendered straight from the CAD model, with an original score.",
    },
  },
  {
    id: "fan-timer-iot",
    title: "Smart Fan Timer, IoT Edition",
    category: "iot",
    image: "/images/fan-timer-iot.webp",
    description: "2-layer ESP32 board around an analog NE555 + CD4017 timer driving a 5 A relay.",
    specs: [
      { label: "Size", value: "61 × 58 mm, 2-layer" },
      { label: "Control", value: "ESP32-WROOM-32D: force-on, force-off, fan sense" },
      { label: "Timing", value: "120 s ON / 80 s OFF, trimmer-adjustable" },
    ],
    details:
      "The ESP32 only overrides the analog timer, so the fan keeps cycling if the firmware or Wi-Fi fails. Timing and part temperatures were checked in an electro-thermal ngspice simulation.",
  },
  {
    id: "fan-timer",
    title: "Smart Fan Timer, Single-Sided",
    category: "power",
    image: "/images/fan-timer.webp",
    gallery: ["/images/fan-timer-sim.webp"],
    description: "Home-etchable single-sided version with an Omron LY2 relay and 1 mm+ tracks.",
    specs: [
      { label: "Size", value: "69 × 50 mm, single-sided" },
      { label: "Relay", value: "Omron LY2-0, 5 A fan load" },
      { label: "Simulated", value: "ON 120.7 s / OFF 80.4 s, relay ≈ 77 °C" },
    ],
    details: "All copper on one side with only two wire links, so it can be toner-transferred and etched at home.",
  },
  {
    id: "cat-feeder-pcb",
    title: "Cat Feeder Controller",
    category: "iot",
    image: "/images/cat-feeder-pcb.webp",
    description: "ESP32-S3 carrier for the smart cat feeding station.",
    specs: [{ label: "I/O", value: "HX711 load cells, RDM6300 RFID, A4988 stepper, VL53L0X" }],
    details: "Plugs into the feeder's electronics bay; the full enclosure and cut files are on GitHub.",
    links: [{ label: "GitHub", url: "https://github.com/NOXUSTIC/smart-cat-feeder" }],
  },
  {
    id: "line-follower-pcb",
    title: "Line Follower PCB (v1)",
    category: "robotics",
    image: "/lovable-uploads/93dee0bb-e255-41eb-bb31-a4ae14e708bd.png",
    description: "My earlier competition line follower board with sensor array and motor drivers.",
    specs: [],
    details:
      "Compact layout with dedicated sensor input circuits, motor driver integration and power management, with ground planes and signal isolation for reliable operation.",
  },
  {
    id: "flight-controller-pcb",
    title: "Flight Controller PCB",
    category: "robotics",
    image: "/lovable-uploads/e967c162-b356-4e25-8ad9-ec31049c431a.JPG",
    description: "Compact STM32F103C8T6 flight controller for multirotors.",
    specs: [
      { label: "MCU", value: "STM32F103C8T6 (Cortex-M3)" },
      { label: "I/O", value: "4 motor outputs, USART telemetry, GPS, BMP180" },
    ],
    details:
      "Organised motor outputs for quadcopter control, a USART port for telemetry, dedicated GPS and barometer ports and expansion headers, in a lightweight form factor.",
  },
];

export type Model = {
  id: string;
  title: string;
  path: string;
  /** Euler rotation (radians) to stand the model upright, if its export is not Y-up. */
  rotation?: [number, number, number];
  /** Size the model is scaled to in the viewer (default 34). */
  fit?: number;
  image: string;
  description: string;
  details: string;
  video?: Video;
};

export const models: Model[] = [
  {
    id: "robotracer",
    title: "RoboTracer",
    path: "/models/robotracer.glb",
    image: "/images/robotracer.webp",
    description: "Rod-frame RoboTracer with coreless drive pods and a suction fan, modelled in CadQuery.",
    details:
      "Parametric Python CAD: 8520 coreless motors through 9T→50T gears, sponge tyres, printed pods and clips on 3 mm carbon rods, and a bell-shaped suction fan between the motors. It uses the real PCB outlines and holes, and every part pair is checked for interference in code.",
  },
  {
    id: "smart-glasses",
    title: "VISION Smart Glasses",
    path: "/models/smart-glasses.glb",
    rotation: [Math.PI / 2, 0, 0],
    fit: 24,
    image: "/images/smart-glasses.webp",
    description: "Clear browline frame with the camera, board, battery, speaker and antenna in place.",
    details:
      "Modelled in CadQuery around the real routed PCB and camera module. The camera hides behind a corner rivet, the board, microSD and antenna run along the right temple, and the battery and speaker sit in the left. The fit was checked against a 3D head scan, which set the nose-pad position and the temple splay.",
    video: {
      src: "/videos/vision-reveal.mp4",
      poster: "/images/vision-reveal-poster.webp",
      title: "Reveal video",
      caption: "27-second reveal rendered straight from the CAD model, with an original score.",
    },
  },
  {
    id: "line-follower",
    title: "Line Follower Robot",
    path: "/models/line-follower.glb",
    image: "/lovable-uploads/a4a443e8-da30-400a-b3fe-770d636d2f42.png",
    description: "Autonomous line-following robot with sensors and motor control.",
    details:
      "Infrared sensors and motor control for precise path following, with detailed mechanical and electronic components.",
  },
  {
    id: "nano-battlebot",
    title: "Nano Battlebot",
    path: "/models/nano-battlebot.glb",
    image: "/lovable-uploads/e967c162-b356-4e25-8ad9-ec31049c431a.png",
    description: "Compact fighting robot for competitive robotics.",
    details: "Armour plating, weapon system and a reinforced chassis built to survive combat.",
  },
];
