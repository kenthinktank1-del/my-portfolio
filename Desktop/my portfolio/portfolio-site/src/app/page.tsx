'use client';

import { AnimatePresence, motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  CircleCheckBig,
  Cpu,
  Download,
  FileText,
  GitBranch,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MoonStar,
  Phone,
  ScrollText,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  TerminalSquare,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { fallbackPortfolioData, getPortfolioData, type PortfolioData } from '@/lib/content';

const roles = [
  'Cybersecurity Professional',
  'IT Endpoint Support Team Lead',
  'Microsoft Intune Administrator',
  'Endpoint Security Specialist',
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-slate-100 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg text-slate-400">{description}</p>
    </div>
  );
}

function Counter({ value }: { value: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number.parseInt(value.replace(/[^0-9]/g, ''), 10);
    const startTime = performance.now();
    const duration = 1000;

    const step = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      setDisplay(Math.round(target * progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [value]);

  return (
    <span className="text-3xl font-semibold text-white">
      {display}
      {value.includes('+') ? '+' : ''}
    </span>
  );
}

export default function Home() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolioData);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [typedIndex, setTypedIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState('All');
  const [certFilter, setCertFilter] = useState('All');
  const [blogQuery, setBlogQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [downloadCount, setDownloadCount] = useState(0);

  const navigation = useMemo(
    () => [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Certifications', href: '#certifications' },
      { label: 'Projects', href: '#projects' },
      { label: 'Education', href: '#education' },
      { label: 'Resume', href: '#resume' },
      { label: 'Contact', href: '#contact' },
    ],
    []
  );

  useEffect(() => {
    getPortfolioData().then((portfolio) => setData(portfolio));
  }, []);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null;
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (typedIndex >= roles.length) {
      setTypedIndex(0);
      return;
    }
    const currentRole = roles[typedIndex];
    let index = 0;
    const interval = window.setInterval(() => {
      setTypedText(currentRole.slice(0, index + 1));
      index += 1;
      if (index === currentRole.length) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setTypedIndex((prev) => (prev + 1) % roles.length);
          setTypedText('');
        }, 1200);
      }
    }, 70);
    return () => window.clearInterval(interval);
  }, [typedIndex]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') {
      return data.projects;
    }
    return data.projects.filter((project) => project.stack.includes(projectFilter));
  }, [data.projects, projectFilter]);

  const certificationFilters = useMemo(() => {
    const organizations = ['All', ...new Set(data.certifications.map((item) => item.organization))];
    return organizations;
  }, [data.certifications]);

  const filteredCertifications = useMemo(() => {
    if (certFilter === 'All') {
      return data.certifications;
    }
    return data.certifications.filter((item) => item.organization === certFilter);
  }, [data.certifications, certFilter]);

  const filteredBlogPosts = useMemo(() => {
    const query = blogQuery.trim().toLowerCase();
    if (!query) {
      return data.blogPosts;
    }
    return data.blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
    );
  }, [data.blogPosts, blogQuery]);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus('sending');
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        {
          from_name: contactForm.name,
          from_email: contactForm.email,
          company: contactForm.company,
          subject: contactForm.subject,
          message: contactForm.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
      );
      setContactStatus('success');
      setContactForm({ name: '', email: '', company: '', subject: '', message: '' });
    } catch {
      setContactStatus('error');
    }
  };

  const handleResumeClick = () => {
    setDownloadCount((prev) => prev + 1);
    window.open(data.profile.resumeUrl || '/Kennedy_Odhiambo_Resume.pdf', '_blank', 'noopener,noreferrer');
  };

  const profileImage = data.profile.image || '/profile-placeholder.svg';
  const resumeUrl = data.profile.resumeUrl || '/Kennedy_Odhiambo_Resume.pdf';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
              <p className="text-lg font-medium tracking-[0.3em] text-cyan-300 uppercase">Loading Portfolio</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header id="home" className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            <ShieldCheck className="h-5 w-5" />
            Kennedy Odhiambo
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-cyan-300">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-200 lg:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-white/10 bg-slate-950/95 px-4 py-4 lg:hidden"
            >
              <div className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-sm text-slate-300">
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="overflow-hidden">
        <section className="relative isolate px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.22),transparent_30%)]" />
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
          </div>
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                <Sparkles className="h-4 w-4" />
                Enterprise Security & Endpoint Leadership
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Hello, I&apos;m <span className="text-cyan-400">{data.profile.name}</span>
              </h1>
              <div className="mt-5 min-h-[3.5rem] text-2xl font-medium text-slate-300 sm:text-3xl">
                <span className="text-cyan-300">{typedText}</span>
                <span className="animate-pulse">|</span>
              </div>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{data.profile.intro}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={resumeUrl} onClick={handleResumeClick} download className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <a href="#certifications" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">
                  <BadgeCheck className="h-4 w-4" />
                  View Certifications
                </a>
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 font-medium text-cyan-300 transition hover:bg-cyan-400/20">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {data.about.stats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                    <Counter value={item.value} />
                    <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="relative">
              <div className="rounded-[2rem] border border-cyan-400/20 bg-white/10 p-4 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl">
                <div className="rounded-[1.6rem] border border-white/10 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>Professional Profile</span>
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-cyan-300">Available</span>
                  </div>
                  <div className="mt-5 flex items-center justify-center rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-6">
                    <Image src={profileImage} alt="Professional portrait placeholder" width={320} height={320} className="w-full max-w-sm rounded-[1.2rem]" priority />
                  </div>
                  <div className="mt-6 space-y-3 text-sm text-slate-400">
                    <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-cyan-400" /><span>{data.profile.location}</span></div>
                    <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-cyan-400" /><span>{data.profile.email}</span></div>
                    <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-cyan-400" /><span>{data.profile.phone}</span></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_0_80px_rgba(8,145,178,0.16)] backdrop-blur-xl lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <SectionHeading eyebrow="About" title="Security-first leadership for modern infrastructure" description="I bridge enterprise endpoint operations, threat awareness, and technical leadership to build durable, auditable environments." />
                <p className="text-lg leading-8 text-slate-400">{data.about.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {data.about.highlights.slice(0, 6).map((highlight) => (
                    <span key={highlight} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200">{highlight}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex items-center gap-3 text-cyan-300"><Cpu className="h-5 w-5" /><h3 className="text-lg font-semibold text-white">Core Strengths</h3></div>
                  <ul className="mt-4 space-y-3 text-slate-400">
                    {data.about.highlights.slice(6).map((item) => (
                      <li key={item} className="flex items-center gap-2"><CircleCheckBig className="h-4 w-4 text-cyan-400" /><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex items-center gap-3 text-cyan-300"><BrainCircuit className="h-5 w-5" /><h3 className="text-lg font-semibold text-white">Operational Focus</h3></div>
                  <p className="mt-4 text-slate-400">Endpoint lifecycle management, hardening governance, rapid incident containment, and leadership communication across IT and security functions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Experience" title="A career shaped by scale, resilience, and leadership" description="A track record of modernizing endpoint environments, strengthening security posture, and leading teams with measurable outcomes." />
            <div className="mt-10 space-y-6">
              {data.experiences.map((experience, index) => (
                <motion.div key={experience.company} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:p-8">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-cyan-300"><BriefcaseBusiness className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.3em]">{experience.duration}</span></div>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{experience.position}</h3>
                      <p className="mt-2 text-lg text-cyan-300">{experience.company}</p>
                    </div>
                    <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">{experience.duration}</div>
                  </div>
                  <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Responsibilities</h4>
                      <ul className="mt-3 space-y-3">
                        {experience.responsibilities.map((item) => (
                          <li key={item} className="flex gap-3 text-slate-400"><CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-cyan-400" /><span>{item}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Achievements</h4>
                      <ul className="mt-3 space-y-3">
                        {experience.achievements.map((item) => (
                          <li key={item} className="flex gap-3 text-slate-400"><Star className="mt-1 h-4 w-4 flex-shrink-0 text-cyan-400" /><span>{item}</span></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Skills" title="Multi-domain expertise, engineered for enterprise success" description="From modern device management to advanced threat detection and response, my toolkit combines leadership and technical depth." />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {data.skills.map((group) => (
                <motion.div key={group.category} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-cyan-300"><Layers3 className="h-5 w-5" /><h3 className="text-xl font-semibold text-white">{group.category}</h3></div>
                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-center justify-between text-sm text-slate-400"><span>{skill.name}</span><span>{skill.level}%</span></div>
                        <div className="h-2 rounded-full bg-slate-800">
                          <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Certifications" title="Validated expertise across security, identity, and modern endpoint operations" description="A curated portfolio of professional credentials that reflect continued growth and enterprise readiness." />
            <div className="mb-8 flex flex-wrap gap-3">
              {certificationFilters.map((organization) => (
                <button key={organization} onClick={() => setCertFilter(organization)} className={`rounded-full px-4 py-2 text-sm transition ${certFilter === organization ? 'bg-cyan-500 text-slate-950' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-cyan-300'}`}>
                  {organization}
                </button>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCertifications.map((certification) => (
                <motion.div key={certification.credentialId} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300"><ShieldCheck className="h-6 w-6" /></div>
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{certification.badge}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{certification.name}</h3>
                  <p className="mt-2 text-sm text-cyan-300">{certification.organization}</p>
                  <div className="mt-5 space-y-2 text-sm text-slate-400">
                    <p>Issued: {certification.issued}</p>
                    <p>Credential ID: {certification.credentialId}</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={certification.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"><ArrowUpRight className="h-4 w-4" />Verify</a>
                    <a href={resumeUrl} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200 transition hover:bg-cyan-400/20"><Download className="h-4 w-4" />PDF</a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Projects" title="Security engineering with a measurable impact" description="Selected work that demonstrates hands-on delivery, automation, and technical leadership." />
            <div className="mb-8 flex flex-wrap gap-3">
              {['All', 'React', 'Next.js', 'PowerShell', 'Python', 'Wazuh'].map((filter) => (
                <button key={filter} onClick={() => setProjectFilter(filter)} className={`rounded-full px-4 py-2 text-sm transition ${projectFilter === filter ? 'bg-cyan-500 text-slate-950' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-cyan-300'}`}>
                  {filter}
                </button>
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <motion.article key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <Image src={project.image} alt={project.title} width={800} height={500} className="h-48 w-full object-cover" />
                  <div className="p-6">
                    <div className="flex items-center justify-between"><h3 className="text-xl font-semibold text-white">{project.title}</h3><span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{project.status}</span></div>
                    <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">{tech}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"><GitBranch className="h-4 w-4" />GitHub</a>
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200 transition hover:bg-cyan-400/20"><ArrowUpRight className="h-4 w-4" />Live Demo</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
            <SectionHeading eyebrow="Education" title="A foundation built for technical depth and leadership" description="Academic training paired with hands-on experience in IT, systems, and security engineering." />
            <div className="mt-10 space-y-6">
              {data.education.map((item) => (
                <div key={item.degree} className="rounded-[1.4rem] border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-cyan-300"><GraduationCap className="h-5 w-5" /><span className="text-sm font-semibold uppercase tracking-[0.3em]">{item.duration}</span></div>
                      <h3 className="mt-2 text-xl font-semibold text-white">{item.degree}</h3>
                      <p className="mt-2 text-cyan-300">{item.institution}</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">{item.duration}</div>
                  </div>
                  <p className="mt-5 text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <SectionHeading eyebrow="Awards & Achievements" title="Recognized for technical excellence and leadership" description="Professional milestones that reflect lasting impact in operational and security programs." />
              <div className="space-y-4">
                {data.awards.map((award) => (
                  <div key={award.title} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <div className="flex items-center gap-3 text-cyan-300"><BadgeCheck className="h-5 w-5" /><h3 className="text-lg font-semibold text-white">{award.title}</h3></div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{award.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <SectionHeading eyebrow="Testimonials" title="Trusted by peers, leaders, and teams" description="Professional recommendations from colleagues and stakeholders who value delivery and discipline." />
              <div className="space-y-4">
                {data.testimonials.map((testimonial) => (
                  <div key={testimonial.name} className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
                    <div className="flex items-center gap-1 text-cyan-400">{Array.from({ length: 5 }).map((_, index) => (<Star key={index} className="h-4 w-4" />))}</div>
                    <p className="mt-4 text-slate-400">“{testimonial.comment}”</p>
                    <div className="mt-5">
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-slate-400">{testimonial.position} • {testimonial.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
            <SectionHeading eyebrow="Resume" title="A concise view of leadership, execution, and security expertise" description="Download a professional CV or view the latest resume snapshot in a browser tab." />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={resumeUrl} onClick={handleResumeClick} download className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"><Download className="h-4 w-4" />Download CV</a>
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"><FileText className="h-4 w-4" />View Resume</a>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/80 p-6 text-sm text-slate-400"><p>Resume downloads tracked: {downloadCount}</p></div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
            <SectionHeading eyebrow="Blog" title="Insights for security, endpoint, and cloud operations" description="An optional publishing space for future technical thought leadership and practical guidance." />
            <div className="mb-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input value={blogQuery} onChange={(event) => setBlogQuery(event.target.value)} placeholder="Search posts" className="w-full bg-transparent text-sm text-slate-200 outline-none" />
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {filteredBlogPosts.map((post) => (
                <div key={post.title} className="rounded-[1.4rem] border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex items-center gap-2 text-cyan-300"><BookOpen className="h-4 w-4" /><span className="text-sm uppercase tracking-[0.3em]">{post.category}</span></div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                    <span>{post.date}</span>
                    <a href="#contact" className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200">Read More <ChevronRight className="h-4 w-4" /></a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <SectionHeading eyebrow="Contact" title="Let’s build secure, modern systems together" description="Open to senior infrastructure, security, and leadership opportunities across enterprise environments." />
              <div className="space-y-4 text-slate-400">
                <div className="flex items-start gap-3"><Mail className="mt-1 h-5 w-5 text-cyan-400" /><div><p className="font-medium text-white">Email</p><a href={`mailto:${data.profile.email}`} className="text-sm hover:text-cyan-300">{data.profile.email}</a></div></div>
                <div className="flex items-start gap-3"><Phone className="mt-1 h-5 w-5 text-cyan-400" /><div><p className="font-medium text-white">Phone</p><a href={`tel:${data.profile.phone}`} className="text-sm hover:text-cyan-300">{data.profile.phone}</a></div></div>
                <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 text-cyan-400" /><div><p className="font-medium text-white">Location</p><p className="text-sm">{data.profile.location}</p></div></div>
                <div className="flex items-start gap-3"><TerminalSquare className="mt-1 h-5 w-5 text-cyan-400" /><div><p className="font-medium text-white">Socials</p><div className="mt-2 flex gap-3"><a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-cyan-400 hover:text-cyan-300"><Globe2 className="h-4 w-4" /></a><a href={data.profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-cyan-400 hover:text-cyan-300"><GitBranch className="h-4 w-4" /></a></div></div></div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-sm text-slate-400">Name</span><input required value={contactForm.name} onChange={(event) => setContactForm({ ...contactForm, name: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400" /></label>
                  <label className="block"><span className="mb-2 block text-sm text-slate-400">Email</span><input required type="email" value={contactForm.email} onChange={(event) => setContactForm({ ...contactForm, email: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400" /></label>
                </div>
                <label className="block"><span className="mb-2 block text-sm text-slate-400">Company</span><input value={contactForm.company} onChange={(event) => setContactForm({ ...contactForm, company: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400" /></label>
                <label className="block"><span className="mb-2 block text-sm text-slate-400">Subject</span><input required value={contactForm.subject} onChange={(event) => setContactForm({ ...contactForm, subject: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400" /></label>
                <label className="block"><span className="mb-2 block text-sm text-slate-400">Message</span><textarea required rows={6} value={contactForm.message} onChange={(event) => setContactForm({ ...contactForm, message: event.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400" /></label>
                <button type="submit" disabled={contactStatus === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"><Send className="h-4 w-4" />{contactStatus === 'sending' ? 'Sending...' : 'Send message'}</button>
                {contactStatus === 'success' && <p className="text-sm text-cyan-300">Message sent. I will get back to you soon.</p>}
                {contactStatus === 'error' && <p className="text-sm text-rose-400">Unable to send right now. Please email me directly.</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/90 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300"><ShieldCheck className="h-5 w-5" />Kennedy Odhiambo</div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">Cybersecurity Professional and IT Endpoint Support Team Lead focused on resilient systems, security-first operations, and modern endpoint strategy.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-slate-400">
            <a href="#about" className="transition hover:text-cyan-300">About</a>
            <a href="#skills" className="transition hover:text-cyan-300">Skills</a>
            <a href="#projects" className="transition hover:text-cyan-300">Projects</a>
            <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
            <a href="/admin" className="transition hover:text-cyan-300">Admin</a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kennedy Odhiambo. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={data.profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-300">LinkedIn</a>
            <a href={data.profile.github} target="_blank" rel="noreferrer" className="hover:text-cyan-300">GitHub</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 z-50 rounded-full bg-cyan-500 p-3 text-slate-950 shadow-lg shadow-cyan-500/20">
            <ChevronRight className="h-5 w-5 rotate-[-90deg]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
