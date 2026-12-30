/**
 * Question bank for NetQuiz.
 * Questions are grouped by category ID (matching js/categories.js) so new
 * categories can be added later without changing the quiz logic.
 *
 * Each question object contains:
 * - question:     The question text shown to the learner
 * - options:      An array of exactly four answer choices
 * - correctIndex: The 0-based index of the correct option (0–3)
 * - explanation:  A short educational note shown after answering
 */

const QUIZ_QUESTIONS = {
  "networking-fundamentals": [
    {
      question: "What does the acronym LAN stand for in computer networking?",
      options: [
        "Large Access Node",
        "Local Area Network",
        "Linked Application Network",
        "Logical Address Number",
      ],
      correctIndex: 1,
      explanation:
        "A LAN (Local Area Network) connects devices within a limited physical area such as a home, classroom, or office building.",
    },
    {
      question:
        "Which networking device is primarily responsible for forwarding data packets between different networks?",
      options: ["Hub", "Repeater", "Router", "Network Interface Card"],
      correctIndex: 2,
      explanation:
        "A router connects separate networks together (for example, your home LAN to the internet) and uses IP addresses to choose the best path for packets.",
    },
    {
      question:
        "Which device connects multiple devices within the same local network and forwards traffic using MAC addresses?",
      options: ["Switch", "Modem", "Firewall", "Repeater"],
      correctIndex: 0,
      explanation:
        "A switch learns the MAC addresses of devices plugged into its ports and sends frames directly to the intended destination device on the local network.",
    },
    {
      question: "What does WAN stand for?",
      options: [
        "Wireless Access Node",
        "Wired Area Network",
        "Web Application Network",
        "Wide Area Network",
      ],
      correctIndex: 3,
      explanation:
        "A WAN (Wide Area Network) spans large geographic distances and links multiple LANs together. The internet is the largest example of a WAN.",
    },
    {
      question:
        "In which network topology does every device connect directly to a single central switch or hub?",
      options: ["Bus topology", "Ring topology", "Star topology", "Line topology"],
      correctIndex: 2,
      explanation:
        "In a star topology, each device has its own dedicated cable to a central device. If one cable fails, the rest of the network stays online.",
    },
    {
      question: "What is the primary purpose of a MAC address?",
      options: [
        "To translate domain names into IP addresses",
        "To uniquely identify a device's network hardware on a local network",
        "To encrypt data sent across Wi-Fi connections",
        "To measure internet download speed",
      ],
      correctIndex: 1,
      explanation:
        "A MAC (Media Access Control) address is a hardware identifier assigned to a network interface card so devices can deliver frames accurately on a local link.",
    },
    {
      question: "What does the term 'bandwidth' describe in networking?",
      options: [
        "The maximum amount of data a connection can transmit in a given amount of time",
        "The physical length of an Ethernet cable",
        "The time delay between sending a request and receiving a reply",
        "The total number of devices connected to a router",
      ],
      correctIndex: 0,
      explanation:
        "Bandwidth measures data capacity over time—typically in bits per second (Mbps or Gbps). Delay between sending and receiving is called latency.",
    },
    {
      question:
        "Which protocol automatically assigns IP addresses to devices when they join a network?",
      options: ["HTTP", "SMTP", "DNS", "DHCP"],
      correctIndex: 3,
      explanation:
        "DHCP (Dynamic Host Configuration Protocol) leases IP addresses, subnet masks, and default gateway details to devices automatically so you do not have to configure them by hand.",
    },
    {
      question:
        "How does full-duplex communication differ from half-duplex communication?",
      options: [
        "Full-duplex only works over Wi-Fi networks",
        "Full-duplex allows data to travel in both directions at the same time",
        "Half-duplex is faster because it uses two separate frequencies",
        "Half-duplex requires a router while full-duplex does not",
      ],
      correctIndex: 1,
      explanation:
        "Full-duplex links can send and receive simultaneously (like a phone call), while half-duplex links only transmit in one direction at a time (like a walkie-talkie).",
    },
    {
      question: "What is the main role of a firewall in a computer network?",
      options: [
        "To boost weak wireless signals across rooms",
        "To permanently store backup copies of websites",
        "To monitor and filter network traffic based on security rules",
        "To convert analog signals into digital signals",
      ],
      correctIndex: 2,
      explanation:
        "A firewall acts as a security barrier that inspects incoming and outgoing network traffic, allowing safe traffic through and blocking unauthorized access.",
    },
  ],
};
