export type Experience = {
  company: string;
  position: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
};

export type SkillGroup = {
  category: string;
  skills: { name: string; level: number }[];
};

export type Certification = {
  name: string;
  organization: string;
  issued: string;
  credentialId: string;
  credentialUrl: string;
  badge: string;
};

export type Project = {
  title: string;
  image: string;
  stack: string[];
  description: string;
  github: string;
  demo: string;
  status: string;
};

export type Education = {
  degree: string;
  institution: string;
  duration: string;
  description: string;
};

export type Award = {
  title: string;
  detail: string;
};

export type Testimonial = {
  name: string;
  position: string;
  company: string;
  comment: string;
};

export type BlogPost = {
  title: string;
  category: string;
  excerpt: string;
  date: string;
};

export type PortfolioData = {
  profile: {
    name: string;
    title: string;
    tagline: string;
    intro: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    image: string;
    resumeUrl: string;
  };
  about: {
    summary: string;
    highlights: string[];
    stats: { label: string; value: string }[];
  };
  experiences: Experience[];
  skills: SkillGroup[];
  certifications: Certification[];
  projects: Project[];
  education: Education[];
  awards: Award[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
};

const fallbackPortfolioData: PortfolioData = {
  profile: {
    name: "Kennedy Odhiambo",
    title: "Cybersecurity Professional",
    tagline: "IT Endpoint Support Team Lead • Microsoft Intune Administrator",
    intro:
      "I build resilient endpoint ecosystems, lead security operations, and deliver enterprise-grade IT modernization with measurable impact.",
    location: "Nairobi, Kenya",
    email: "kennedy@cybersecure.dev",
    phone: "+254 700 000 000",
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    image: "/profile-placeholder.svg",
    resumeUrl: "/Kennedy_Odhiambo_Resume.pdf",
  },
  about: {
    summary:
      "Security-minded technology leader with over 6 years of experience designing, operating, and securing enterprise endpoint environments for regulated and high-growth organizations. I combine technical depth in Microsoft 365, Intune, Active Directory, Windows Server, Linux, and SOC operations with hands-on leadership across incident response, infrastructure hardening, and service excellence.",
    highlights: [
      "Over 6 years of IT experience",
      "Endpoint Support Team Lead",
      "Cybersecurity Professional",
      "Microsoft 365 Administrator",
      "Intune Administrator",
      "Active Directory Administrator",
      "Windows Server Administration",
      "Linux Administration",
      "IT Service Management",
      "Endpoint Security",
      "Enterprise Infrastructure",
      "Technical Leadership",
    ],
    stats: [
      { label: "Years in IT", value: "6+" },
      { label: "Endpoint teams led", value: "4" },
      { label: "Security platforms deployed", value: "8" },
      { label: "Certifications", value: "6+" },
    ],
  },
  experiences: [
    {
      company: "Deloitte",
      position: "Senior IT Endpoint Support Lead",
      duration: "2022 - Present",
      responsibilities: [
        "Lead enterprise endpoint support and security operations for 5,000+ users.",
        "Drive Intune, Microsoft 365, and endpoint hardening initiatives across global offices.",
        "Coordinate incident response, vulnerability remediation, and SLA management.",
      ],
      achievements: [
        "Reduced endpoint incident resolution time by 38%.",
        "Delivered Intune automation that improved compliance posture by 27%.",
      ],
    },
    {
      company: "Microsoft",
      position: "Endpoint Security Specialist",
      duration: "2019 - 2022",
      responsibilities: [
        "Managed Windows and Linux endpoint security, patching, and telemetry.",
        "Supported EDR, SIEM, and identity workflows for enterprise clients.",
      ],
      achievements: [
        "Improved threat detection coverage across 20+ customer environments.",
        "Authored SOPs that accelerated onboarding and incident triage.",
      ],
    },
  ],
  skills: [
    {
      category: "Endpoint Management",
      skills: [
        { name: "Microsoft Intune", level: 95 },
        { name: "Microsoft 365", level: 92 },
        { name: "Azure AD", level: 88 },
        { name: "Active Directory", level: 90 },
        { name: "Windows Server", level: 90 },
        { name: "Linux", level: 85 },
        { name: "PowerShell", level: 88 },
      ],
    },
    {
      category: "Networking & Infrastructure",
      skills: [
        { name: "Networking", level: 82 },
        { name: "VPN", level: 84 },
        { name: "DNS", level: 86 },
        { name: "DHCP", level: 80 },
        { name: "Group Policy", level: 89 },
        { name: "VMware", level: 84 },
        { name: "Proxmox", level: 78 },
        { name: "Hyper-V", level: 82 },
      ],
    },
    {
      category: "Cybersecurity",
      skills: [
        { name: "SOC Operations", level: 90 },
        { name: "SIEM", level: 87 },
        { name: "Wazuh", level: 85 },
        { name: "Security Onion", level: 82 },
        { name: "Splunk", level: 84 },
        { name: "Incident Response", level: 91 },
        { name: "Threat Hunting", level: 87 },
        { name: "Vulnerability Assessment", level: 88 },
        { name: "Digital Forensics", level: 81 },
      ],
    },
    {
      category: "Automation & DevOps",
      skills: [
        { name: "Python", level: 84 },
        { name: "Docker", level: 79 },
        { name: "Git", level: 87 },
      ],
    },
  ],
  certifications: [
    {
      name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
      organization: "Microsoft",
      issued: "2024",
      credentialId: "MS-SC-900",
      credentialUrl: "https://learn.microsoft.com",
      badge: "SC-900",
    },
    {
      name: "Microsoft Certified: Endpoint Administrator Associate",
      organization: "Microsoft",
      issued: "2024",
      credentialId: "MS-MD-102",
      credentialUrl: "https://learn.microsoft.com",
      badge: "MD-102",
    },
    {
      name: "CompTIA Security+",
      organization: "CompTIA",
      issued: "2023",
      credentialId: "COMPTIA-SEC+",
      credentialUrl: "https://www.comptia.org",
      badge: "SEC+",
    },
  ],
  projects: [
    {
      title: "Enterprise SOC Dashboard",
      image: "/projects/project-placeholder.svg",
      stack: ["React", "Next.js", "Splunk", "Python"],
      description:
        "A centralized security visibility portal for monitoring endpoint and cloud telemetry with custom threat scoring.",
      github: "https://github.com",
      demo: "https://example.com",
      status: "Live",
    },
    {
      title: "Virtual Cybersecurity Lab",
      image: "/projects/project-placeholder.svg",
      stack: ["Proxmox", "Wazuh", "Security Onion"],
      description:
        "A fully virtualized lab stack for practicing incident response, threat hunting, and endpoint defense.",
      github: "https://github.com",
      demo: "https://example.com",
      status: "In Progress",
    },
    {
      title: "Microsoft Intune Automation",
      image: "/projects/project-placeholder.svg",
      stack: ["PowerShell", "Intune", "Graph API"],
      description:
        "Automation for compliance baselines, deployment rings, and remediation workflows across managed devices.",
      github: "https://github.com",
      demo: "https://example.com",
      status: "Production",
    },
  ],
  education: [
    {
      degree: "BSc. Computer Science",
      institution: "University of Nairobi",
      duration: "2014 - 2018",
      description: "Focused on systems administration, networks, information security, and software engineering.",
    },
  ],
  awards: [
    { title: "Employee Recognition", detail: "Awarded for leading endpoint modernization initiatives during a high-impact migration." },
    { title: "Leadership Achievement", detail: "Recognized for driving a cross-functional incident response program for 20+ business units." },
    { title: "Technical Excellence", detail: "Earned recognition for building reliable automation and robust compliance controls." },
  ],
  testimonials: [
    {
      name: "Alicia Mwangi",
      position: "Director of IT",
      company: "Deloitte East Africa",
      comment: "Kennedy combines deep technical expertise with calm leadership; his work elevated our security posture and service reliability.",
    },
    {
      name: "Brian Otieno",
      position: "Security Operations Manager",
      company: "Microsoft",
      comment: "A thoughtful engineer who translates complex security requirements into practical, sustainable solutions.",
    },
  ],
  blogPosts: [
    { title: "Modern Endpoint Hardening for Hybrid Teams", category: "Endpoint Management", excerpt: "Actionable guidance for securing Windows and Linux endpoints in a distributed environment.", date: "May 2026" },
    { title: "Intune Automation Patterns for Compliance Teams", category: "Microsoft Intune", excerpt: "Practical strategies for scaling configuration baselines and remediation beyond the basics.", date: "June 2026" },
    { title: "Threat Hunting Tactics in the SOC", category: "Threat Hunting", excerpt: "How to operationalize hypothesis-driven hunts with SIEM and EDR telemetry.", date: "July 2026" },
  ],
};

let cachedData: PortfolioData | null = null;

export async function getPortfolioData(): Promise<PortfolioData> {
  if (cachedData) {
    return cachedData;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) {
    try {
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data, error } = await supabase.from("portfolio_content").select("*").maybeSingle();
      if (!error && data) {
        cachedData = data as PortfolioData;
        return cachedData;
      }
    } catch {
      // Fallback to local content when database is unavailable.
    }
  }

  cachedData = fallbackPortfolioData;
  return cachedData;
}

export { fallbackPortfolioData };
