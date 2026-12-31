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

  "osi-model": [
    {
      question:
        "What is the main purpose of the OSI (Open Systems Interconnection) model in computer networking?",
      options: [
        "To replace IP addresses with hardware addresses on the internet",
        "To provide a standard framework that breaks network communication into seven logical layers",
        "To manufacture identical network cables and routers worldwide",
        "To encrypt all web traffic automatically between browsers and servers",
      ],
      correctIndex: 1,
      explanation:
        "The OSI model divides network communication into seven standardized layers so vendors, engineers, and learners can design interoperable systems, understand how data moves, and troubleshoot problems one layer at a time.",
    },
    {
      question:
        "Which sequence correctly lists the seven OSI model layers from Layer 1 (bottom) to Layer 7 (top)?",
      options: [
        "Physical, Network, Data Link, Transport, Session, Presentation, Application",
        "Physical, Data Link, Transport, Network, Presentation, Session, Application",
        "Physical, Data Link, Network, Transport, Session, Presentation, Application",
        "Data Link, Physical, Network, Transport, Session, Application, Presentation",
      ],
      correctIndex: 2,
      explanation:
        "From bottom to top (Layers 1 to 7), the OSI layers are Physical, Data Link, Network, Transport, Session, Presentation, and Application. A popular memory aid is: \"Please Do Not Throw Sausage Pizza Away.\"",
    },
    {
      question:
        "Which OSI layer interacts directly with end-user software protocols such as HTTP, DNS, and SMTP?",
      options: [
        "Application Layer (Layer 7)",
        "Presentation Layer (Layer 6)",
        "Transport Layer (Layer 4)",
        "Network Layer (Layer 3)",
      ],
      correctIndex: 0,
      explanation:
        "The Application Layer (Layer 7) is closest to the user and provides network services directly to applications like web browsers and email clients through protocols such as HTTP, DNS, and SMTP.",
    },
    {
      question:
        "Which OSI layer is responsible for logical addressing (such as IP addresses) and routing packets across different networks?",
      options: [
        "Physical Layer (Layer 1)",
        "Data Link Layer (Layer 2)",
        "Transport Layer (Layer 4)",
        "Network Layer (Layer 3)",
      ],
      correctIndex: 3,
      explanation:
        "The Network Layer (Layer 3) handles logical IP addressing and path selection across interconnected networks. Routers operate primarily at this layer to forward packets toward their destination network.",
    },
    {
      question:
        "At which OSI layer do MAC addresses and standard Ethernet switches operate to deliver frames within a local network?",
      options: [
        "Physical Layer (Layer 1)",
        "Data Link Layer (Layer 2)",
        "Network Layer (Layer 3)",
        "Session Layer (Layer 5)",
      ],
      correctIndex: 1,
      explanation:
        "The Data Link Layer (Layer 2) handles node-to-node delivery on the same local link using MAC addresses. Ethernet switches inspect Layer 2 frames and forward them out the appropriate port.",
    },
    {
      question:
        "Which of the following is a primary responsibility of the Transport Layer (Layer 4)?",
      options: [
        "Converting binary bits into electrical signals or light pulses",
        "Assigning physical MAC addresses to network interface cards",
        "Providing end-to-end communication using port numbers, segmentation, and optional reliability",
        "Formatting text characters and compressing images for display",
      ],
      correctIndex: 2,
      explanation:
        "The Transport Layer (Layer 4) manages end-to-end delivery between applications using port numbers (via protocols like TCP and UDP), splits data into segments, and provides error recovery and flow control when using TCP.",
    },
    {
      question:
        "What is the correct Protocol Data Unit (PDU) name used at the Data Link Layer (Layer 2)?",
      options: ["Frame", "Packet", "Segment", "Bit"],
      correctIndex: 0,
      explanation:
        "Each lower OSI layer has a standard PDU name: Data at Layers 7–5, Segment (TCP) or Datagram (UDP) at Layer 4, Packet at Layer 3, Frame at Layer 2, and Bit at Layer 1.",
    },
    {
      question:
        "What happens during encapsulation as data travels down the OSI model on the sending device?",
      options: [
        "Each layer removes its header and sends raw data directly to the cable",
        "Data is converted straight from Layer 7 to Layer 1 without added metadata",
        "The receiving computer encrypts the frame before reading the IP address",
        "Each layer wraps the data from the layer above with its own header (and Layer 2 also adds a trailer)",
      ],
      correctIndex: 3,
      explanation:
        "Encapsulation adds layer-specific control information (headers, plus a trailer at Layer 2) as data moves down from Layer 7 to Layer 1. Decapsulation reverses the process at the destination, stripping headers off on the way back up.",
    },
    {
      question:
        "How do the Session Layer (Layer 5) and Presentation Layer (Layer 6) differ in responsibility?",
      options: [
        "Session routes packets between LANs, while Presentation connects cables to ports",
        "Session manages communication dialogs between devices, while Presentation handles data formatting, encryption, and compression",
        "Session assigns IP addresses, while Presentation assigns MAC addresses",
        "Session checks Ethernet frame errors, while Presentation delivers email messages",
      ],
      correctIndex: 1,
      explanation:
        "The Session Layer (Layer 5) opens, maintains, and terminates communication sessions between applications. The Presentation Layer (Layer 6) translates, compresses, and encrypts or decrypts data so both sides can interpret it properly.",
    },
    {
      question:
        "A user reports they have no internet connection. You check the back of their computer and discover the Ethernet cable is unplugged. Which OSI layer does this problem belong to?",
      options: [
        "Network Layer (Layer 3)",
        "Data Link Layer (Layer 2)",
        "Physical Layer (Layer 1)",
        "Application Layer (Layer 7)",
      ],
      correctIndex: 2,
      explanation:
        "Unplugged cables, damaged connectors, dead switch ports, and loss of signal are all Physical Layer (Layer 1) issues. Checking Layer 1 first is a classic troubleshooting habit because higher layers cannot work without a physical link.",
    },
  ],
};
