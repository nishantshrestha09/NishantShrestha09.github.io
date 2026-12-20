/* ============================================================
   PROJECT DATA — Edit this file to update your portfolio.
   Add / remove projects. Fields:
   name, category (ai|iot|electronics), image, desc,
   problem, mechanism, research, tech[], status, demo (video link or "")
   ============================================================ */
window.PROJECTS = [
  {
    name: "AI Electric Bike",
    category: "ai",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop",
    desc: "NFC-ring authenticated intelligent electric bike — the flagship project of this portfolio.",
    problem: "Conventional bikes rely on physical keys that can be lost or copied, and give the rider no intelligent assistance or data about the vehicle.",
    mechanism: "ESP32/Arduino controller reads the rider's NFC ring for authentication, drives the BLDC motor via a motor controller, monitors battery via BMS, and runs AI features for rider/vehicle intelligence.",
    research: "EV drivetrain sizing, battery safety, NFC security, and affordable local assembly for the Nepali market.",
    tech: ["BLDC Motor","Battery + BMS","ESP32","NFC","AI/ML","Embedded C++"],
    status: "⚙️ In Development",
    demo: ""
  },
  {
    name: "Nepali Kanchha V5 — AI Companion Robot",
    category: "ai",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
    desc: "An AI companion robot designed for Nepali homes — voice, intelligence and personality.",
    problem: "People need accessible, interactive robotic companions that understand local context and language.",
    mechanism: "Microcontroller + sensors + voice/AI modules process speech and surroundings, responding through motors, display and sound.",
    research: "Human-robot interaction, Nepali-context voice interfaces, and low-cost companion robotics.",
    tech: ["AI/ML","Voice Module","Sensors","Servo Motors","Python"],
    status: "✅ Built — V5 Iteration",
    demo: ""
  },
  {
    name: "Smart Agriculture IoT System",
    category: "iot",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop",
    desc: "Soil and weather monitoring that helps farmers decide when and how much to irrigate.",
    problem: "Farmers often irrigate by guesswork, wasting water and hurting yields.",
    mechanism: "Soil moisture, temperature and humidity sensors stream data from ESP32 nodes to a dashboard; thresholds trigger irrigation guidance/alerts.",
    research: "Low-cost sensor calibration for Nepali soil types and water-saving irrigation logic.",
    tech: ["ESP32","Soil Sensors","DHT11/22","IoT Dashboard","Wi-Fi"],
    status: "✅ Working Prototype",
    demo: ""
  },
  {
    name: "Portable Emergency SOS System",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    desc: "A pocket-size SOS device that alerts family and nearby help with one press.",
    problem: "In an emergency — especially when a person cannot speak — there is often no fast way to call for help.",
    mechanism: "Button/GSM-based unit sends location SMS/calls to preset contacts and sounds a loud buzzer to attract attention.",
    research: "Reliability in low-network areas, battery life, and false-trigger prevention.",
    tech: ["GSM/GPS","Buzzer","Battery System","Embedded C"],
    status: "✅ Working Prototype",
    demo: ""
  },
  {
    name: "Line Follower Robot",
    category: "ai",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=1200&auto=format&fit=crop",
    desc: "Classic IR-sensor robot that follows a black line at speed using PID control.",
    problem: "A foundation build for learning closed-loop control and sensor arrays.",
    mechanism: "Infrared sensor array reads the line; PID algorithm steers differential motors in real time.",
    research: "PID tuning for speed vs. stability on curves.",
    tech: ["Arduino","IR Sensors","PID Control","DC Motors"],
    status: "✅ Completed",
    demo: ""
  },
  {
    name: "Obstacle Avoiding Robot",
    category: "ai",
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop",
    desc: "Ultrasonic robot that detects walls and navigates around them autonomously.",
    problem: "Autonomous navigation basics — sense, decide, move — in miniature.",
    mechanism: "Ultrasonic sensor measures distance; controller stops, scans left/right with a servo, and steers the clear path.",
    research: "Sensor blind spots and turning-angle optimization.",
    tech: ["Arduino","Ultrasonic Sensor","Servo","Motor Driver"],
    status: "✅ Completed",
    demo: ""
  },
  {
    name: "Smart Home Automation (IoT)",
    category: "iot",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop",
    desc: "Control lights and appliances from your phone with relay + ESP32 automation.",
    problem: "Manual switching wastes energy and offers no remote control or scheduling.",
    mechanism: "ESP32 + relays switch appliances; a phone/web dashboard sends commands over Wi-Fi with timers and schedules.",
    research: "Safe mains switching, energy-saving schedules, and offline fallback mode.",
    tech: ["ESP32","Relays","Wi-Fi","Mobile Dashboard"],
    status: "✅ Completed",
    demo: ""
  },
  {
    name: "Bluetooth RC / Manual Control Bot",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop",
    desc: "Phone-controlled robot car — the gateway build into wireless control.",
    problem: "Learning wireless serial communication and safe motor driving.",
    mechanism: "HC-05 Bluetooth module receives phone commands; Arduino drives L298N motor driver accordingly.",
    research: "Latency and range of classic Bluetooth in hobby robotics.",
    tech: ["Arduino","HC-05 Bluetooth","L298N","Android App"],
    status: "✅ Completed",
    demo: ""
  }
];

/* Gallery images — replace URLs with your own photos in assets/ */
window.GALLERY = [
  ["https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop","AI Companion Robot"],
  ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=900&auto=format&fit=crop","AI Electric Bike"],
  ["https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop","Circuit & Electronics"],
  ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=900&auto=format&fit=crop","Engineering Work"],
  ["https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=900&auto=format&fit=crop","Robotics Build"],
  ["https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=900&auto=format&fit=crop","Prototyping & Research"],
  ["https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop","Maker Workspace"],
  ["https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=900&auto=format&fit=crop","Smart Agriculture"]
];
