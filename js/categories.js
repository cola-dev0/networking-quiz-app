/**
 * Quiz category definitions for the Networking Quiz App.
 * Keeping category metadata in its own file makes it easy to add
 * questions later (for example, in js/questions.js) and keeps the
 * homepage HTML clean and maintainable.
 */

const QUIZ_CATEGORIES = [
  {
    id: "networking-fundamentals",
    title: "Networking Fundamentals",
    description:
      "Learn core concepts including LANs, WANs, network topologies, routers, switches, and how devices communicate.",
    level: "Beginner",
    accent: "cyan",
    topics: ["LAN & WAN", "Topologies", "Routers & Switches"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="2.5"></circle>
      <circle cx="5" cy="18" r="2.5"></circle>
      <circle cx="19" cy="18" r="2.5"></circle>
      <line x1="10.6" y1="7.1" x2="6.4" y2="15.8"></line>
      <line x1="13.4" y1="7.1" x2="17.6" y2="15.8"></line>
      <line x1="7.5" y1="18" x2="16.5" y2="18"></line>
    </svg>`,
  },
  {
    id: "osi-model",
    title: "OSI Model",
    description:
      "Understand all seven layers of the OSI reference model, their responsibilities, and how data is encapsulated.",
    level: "Core",
    accent: "violet",
    topics: ["7 Layers", "Encapsulation", "PDUs"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 12 12 17 22 12"></polyline>
      <polyline points="2 17 12 22 22 17"></polyline>
    </svg>`,
  },
  {
    id: "ip-addressing",
    title: "IP Addressing",
    description:
      "Practice IPv4 and IPv6 basics, public vs. private address ranges, subnet masks, and CIDR notation.",
    level: "Core",
    accent: "emerald",
    topics: ["IPv4 & IPv6", "Subnet Masks", "CIDR"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="6" rx="2"></rect>
      <rect x="3" y="14" width="18" height="6" rx="2"></rect>
      <line x1="7" y1="7" x2="7.01" y2="7"></line>
      <line x1="7" y1="17" x2="7.01" y2="17"></line>
      <line x1="11" y1="7" x2="17" y2="7"></line>
      <line x1="11" y1="17" x2="17" y2="17"></line>
    </svg>`,
  },
  {
    id: "tcp-and-udp",
    title: "TCP and UDP",
    description:
      "Compare connection-oriented and connectionless transport protocols, the 3-way handshake, and common ports.",
    level: "Intermediate",
    accent: "amber",
    topics: ["3-Way Handshake", "Reliability", "Port Numbers"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="17 1 21 5 17 9"></polyline>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
      <polyline points="7 23 3 19 7 15"></polyline>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
    </svg>`,
  },
  {
    id: "dns-and-http",
    title: "DNS and HTTP",
    description:
      "Explore how domain names resolve to IP addresses and how browsers exchange web requests, methods, and status codes.",
    level: "Beginner",
    accent: "blue",
    topics: ["Domain Lookup", "HTTP Methods", "Status Codes"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"></circle>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <path d="M12 3a14 14 0 0 1 0 18"></path>
      <path d="M12 3a14 14 0 0 0 0 18"></path>
    </svg>`,
  },
];
