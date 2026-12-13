import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Activity, ArrowUp, Braces, Check, ChevronDown, CodeXml, Copy, Download, GraduationCap, MapPin, Menu, MonitorSmartphone, Moon, Sun, Terminal, Trophy, X } from 'lucide-react';
import { credentials, education, learning, profile, projects, skillGroups } from './data';
import type { Project } from './data';

const navigation = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['education', 'Education'], ['credentials', 'Certifications'], ['contact', 'Contact'],
];
const themeKey = 'ahsaan-portfolio-theme';

function assetUrl(path: string) {
  return new URL(path.replace(/^\/+/, ''), document.baseURI).href;
}

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'light');
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      let saved;
      try { saved = localStorage.getItem(themeKey); } catch { /* Storage is optional. */ }
      if (saved !== 'light' && saved !== 'dark') setTheme(media.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';
  return <button className="icon-button" type="button" aria-label={`Switch to ${next} mode`} onClick={() => {
    setTheme(next);
    try { localStorage.setItem(themeKey, next); } catch { /* Keep the selection for this visit. */ }
  }}>{next === 'light' ? <Sun /> : <Moon />}</button>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      const current = [...navigation].reverse().find(([id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 170;
      });
      setActive(current?.[0] ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className="nav shell" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); }
  }}>
    <a className="brand" href="#home" onClick={() => setOpen(false)}><img className="site-logo" src={assetUrl('/site-logo.webp')} alt="" width={40} height={40} />{profile.name}</a>
    <nav aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'} id="navigation">
      {navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <div className="flex items-center gap-2">
      {profile.cv && <a className="icon-button cv" href={profile.cv} download aria-label="Download CV"><Download /></a>}
      <ThemeToggle />
      <button ref={menuButton} className="icon-button menu" type="button" aria-controls="navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return <motion.section className="section" id={id} aria-labelledby={`${id}-heading`}
    initial={reduced ? false : { y: 10 }} whileInView={{ y: 0 }} viewport={{ once: true }}
    transition={{ duration: .35 }}>
    <h2 id={`${id}-heading`}>{title}</h2>{children}
  </motion.section>;
}

const issuerLogos: Record<string, string> = {
  'University of Moratuwa (CODL)': '/issuer-logos/moratuwa-mark.webp',
  'Lanka Education and Research Network (LEARN)': '/issuer-logos/learn-mark.webp',
  Udemy: '/issuer-logos/udemy-mark.webp',
  TryHackMe: '/issuer-logos/tryhackme.svg',
  HackerRank: '/skill-icons/hackerrank.svg',
};

function HackerRankLogo() {
  return <img className="hackerrank-logo" src={assetUrl('/skill-icons/hackerrank.svg')} alt="" width={18} height={18} loading="lazy" />;
}

type MailDraft = { name: string; email: string; subject: string; message: string };
const OpenEmailDialog = createContext<((draft?: MailDraft) => void) | undefined>(undefined);

function GmailIcon() {
  return <img src={assetUrl('/skill-icons/gmail.png')} alt="" width={20} height={20} />;
}

function OutlookIcon() {
  return <img src={assetUrl('/skill-icons/outlook.svg')} alt="" width={20} height={20} />;
}

function GitHubIcon() {
  return <img className="github-logo" src={assetUrl('/skill-icons/github.svg')} alt="" width={26} height={26} />;
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '');
}

function SocialLinks({ showEmail = true, showLinkedIn = true }: { showEmail?: boolean; showLinkedIn?: boolean }) {
  return <div className="social flex flex-wrap gap-3">
    {showLinkedIn && profile.linkedIn && <a href={profile.linkedIn}><img className="linkedin-logo" src={assetUrl('/skill-icons/linkedin.png')} alt="" width={18} height={18} loading="lazy" /> LinkedIn</a>}
    {showEmail && profile.email && <a href="#contact"><GmailIcon /> Gmail</a>}
    {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub</a>}
    {profile.codingProfiles.map(item => <a href={item.url} key={item.name}>{item.name === 'HackerRank' && <HackerRankLogo />}{item.name}</a>)}
  </div>;
}

function Hero() {
  return <section className="hero" id="home" aria-labelledby="intro">
    <div className="hero-copy">
      {profile.availableForInternships && <p className="availability"><span /> Open to internships</p>}
      <p className="live-status"><span aria-hidden="true" />LEARNING. BUILDING. GROWING.</p>
      <p className="role">{profile.title}</p>
      <h1 id="intro">Hi, I’m <span>{profile.name}.</span></h1>
      <p className="hero-lead"></p>
      <p>I’m an aspiring software engineer at Eastern University’s Trincomalee Campus, turning computer science concepts into practical projects.</p>
      <div className="flex flex-wrap gap-3 hero-actions">
        <a className="button primary" href="#projects">View projects</a>
        <a className="button" href="#contact">Contact me</a>
        {profile.cv && <a className="button" href={profile.cv} download><Download /> Download CV</a>}
      </div>
      <SocialLinks />
    </div>
    <div className="hero-media">
      <div className="editor panel developer-snapshot">
        <div className="editor-bar"><CodeXml /> Developer snapshot <span>PROFILE</span></div>
        <div className="developer-content">
          <p className="developer-kicker">SOFTWARE ENGINEERING</p>
          <h2>Thoughtful Problem-Solving.<br />Practical Software.</h2>
          <p className="developer-description">I’m building strong software engineering foundations through hands-on coding, computer science coursework, and collaboration.</p>
          <div className="developer-section">
            <strong>How I work</strong>
            <ol className="developer-workflow">
              <li><span>01</span>Understand</li>
              <li><span>02</span>Build</li>
              <li><span>03</span>Test</li>
              <li><span>04</span>Improve</li>
            </ol>
          </div>
        </div>
      </div>
      <div className="hero-identity panel">
        <img className="site-logo avatar" src={assetUrl(profile.photo || '/site-logo.webp')} alt={profile.photo ? profile.name : ''} width={46} height={46} />
        <div><strong>{profile.goal}</strong><small><MapPin /> {profile.location}</small></div>
      </div>
    </div>
  </section>;
}

function Filters({ options, value, select, label }: { options: string[]; value: string; select: (value: string) => void; label: string }) {
  return <div className="filters flex flex-wrap gap-2" role="group" aria-label={label}>
    {options.map(option => <button key={option} type="button" aria-pressed={value === option} onClick={() => select(option)}>{option}</button>)}
  </div>;
}

function Skills() {
  const [filter, setFilter] = useState('All');
  return <Section id="skills" title="Technical skills">
    <Filters options={['All', ...skillGroups.map(group => group.name)]} value={filter} select={setFilter} label="Skill categories" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {skillGroups.filter(group => filter === 'All' || group.name === filter).map(group => <article key={group.name} className="panel info">
        <CodeXml className="accent-icon" /><h3>{group.name}</h3>
        <p className="muted-label">Familiar</p><Tags items={group.familiar} showSkillIcons />
        <p className="muted-label">Currently learning</p><Tags items={group.learning} showSkillIcons />
      </article>)}
    </div>
  </Section>;
}

const skillIcons: Record<string, string> = {
  C: 'c', 'C++': 'cplusplus', JavaScript: 'javascript', Python: 'python',
  HTML: 'html5', HTML5: 'html5', CSS: 'css3', CSS3: 'css3', React: 'react',
  Flutter: 'flutter', Dart: 'dart', Firebase: 'firebase', 'Google Maps': 'googlemaps',
  'VS Code': 'vscode', Git: 'git', GitHub: 'github',
};

function Tags({ items, showSkillIcons = false }: { items: string[]; showSkillIcons?: boolean }) {
  return <ul className="tags flex flex-wrap gap-2">{items.map(item => {
    const icon = showSkillIcons ? skillIcons[item] : undefined;
    return <li key={item} className={showSkillIcons ? 'skill-tag' : undefined}>
      {icon && <img className={icon === 'github' ? 'skill-icon-github' : undefined} src={assetUrl(`/skill-icons/${icon}.svg`)} alt="" width={18} height={18} loading="lazy" />}
      {showSkillIcons && item === 'Responsive design' && <MonitorSmartphone aria-hidden="true" width={18} height={18} />}
      {item}
    </li>;
  })}</ul>;
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) return <img className="project-image" src={assetUrl(project.image)} alt={`${project.name} interface`} loading="lazy" />;
  return <div className={`project-preview ${project.preview}`}>
    {project.preview === 'tasks' && <div className="task-mock"><strong>TaskFlow <small>C++ console prototype</small></strong><span><Check /> Add and validate tasks</span><span><Check /> Set priority and status</span><span><Check /> Update, complete, delete</span></div>}
    {project.logo && <img className="project-logo" src={assetUrl(project.logo)} alt={`${project.name} logo`} width={112} height={112} loading="lazy" />}
    {project.preview === 'ride' && !project.logo && <div className="ride-mock"><MapPin /><span /><MapPin /><small>Rider to driver</small></div>}
    {project.preview === 'custom' && <Braces aria-hidden="true" />}
  </div>;
}

function Projects() {
  const [filter, setFilter] = useState('All');
  return <Section id="projects" title="Featured projects">
    <Filters options={['All', ...new Set(projects.map(project => project.category))]} value={filter} select={setFilter} label="Project categories" />
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.filter(project => filter === 'All' || project.category === filter).map(project => <article className="panel project" key={project.name}>
        <ProjectPreview project={project} />
        <div className="info">
          <p className="muted-label">{project.status}</p><h3>{project.name}</h3><p>{project.description}</p>
          {project.progress && <div className="project-progress">
            <strong>Current progress</strong>
            <p>{project.progress}</p>
            {project.nextMilestone && <p className="project-next"><strong>Suggested next milestone</strong>{project.nextMilestone}</p>}
          </div>}
          <Tags items={project.stack} showSkillIcons />
          <details><summary>View project details</summary>
            <ul className="list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <div className="flex flex-wrap gap-3">{project.repository && <a href={project.repository}>Repository</a>}{project.demo && <a href={project.demo}>Live demo</a>}</div>
          </details>
        </div>
      </article>)}
    </div>
  </Section>;
}

function DeveloperActivity() {
  return <Section id="activity" title="Developer activity">
    <div className="panel info">
      <Activity className="accent-icon" /><h3>Current focus</h3>
      <p>Developing TaskFlow and practicing C++ object-oriented programming and data structures.</p>
      <h3 className="hackerrank-label"><HackerRankLogo /> HackerRank badges</h3>
      <Tags items={profile.codingBadges} />
      <SocialLinks showEmail={false} showLinkedIn={false} />
    </div>
  </Section>;
}

function Contact() {
  const openEmailDialog = useContext(OpenEmailDialog);
  const [formError, setFormError] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState('');
  const emailCopiedTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(emailCopiedTimeout.current), []);

  async function copyContactEmail() {
    window.clearTimeout(emailCopiedTimeout.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setEmailCopyStatus('Email address copied.');
      emailCopiedTimeout.current = window.setTimeout(() => {
        setEmailCopied(false);
        setEmailCopyStatus('');
      }, 10_000);
    } catch {
      setEmailCopied(false);
      setEmailCopyStatus('Copy unavailable. Select and copy the address above.');
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if ([...fields.values()].some(value => typeof value === 'string' && !value.trim())) {
      setFormError('Please complete every field before continuing.');
      return;
    }
    const draft: MailDraft = {
      name: String(fields.get('name') ?? ''),
      email: String(fields.get('email') ?? ''),
      subject: String(fields.get('subject') ?? ''),
      message: String(fields.get('message') ?? ''),
    };
    setFormError('');
    openEmailDialog?.(draft);
  }
  return <Section id="contact" title="Get in touch">
    <div className="panel info contact">
      <div className="contact-details"><h3>Internships and collaboration</h3><p><MapPin className="inline-icon" /> {profile.location}</p>
        {profile.email && <button type="button" className="contact-mail" aria-label={emailCopied ? 'Email address copied' : 'Copy email address'} onClick={copyContactEmail}>
            <GmailIcon />
            <span><strong>Gmail</strong><span>{profile.email}</span></span>
            {emailCopied ? <Check className="contact-copy-icon copied" aria-hidden="true" /> : <Copy className="contact-copy-icon" aria-hidden="true" />}
          </button>}
        <span className="sr-only" role="status">{emailCopyStatus}</span>
        {profile.linkedIn && <a className="contact-profile" href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
            <img className="linkedin-logo" src={assetUrl('/skill-icons/linkedin.png')} alt="" width={26} height={26} />
            <span><strong>LinkedIn</strong><span>{displayUrl(profile.linkedIn)}</span></span>
          </a>}
        {profile.github && <a className="contact-profile" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            <span><strong>GitHub</strong><span>{displayUrl(profile.github)}</span></span>
          </a>}
        {profile.codingProfiles.map(item => item.name === 'HackerRank' && <a className="contact-profile" key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">
            <HackerRankLogo />
            <span><strong>HackerRank</strong><span>hackerrank.com/mohamedahsaan</span></span>
          </a>)}
        {!profile.email && !profile.linkedIn && !profile.github && <p>Contact details will be added here.</p>}
      </div>
      <form onSubmit={send} className="contact-form">
        <div className="contact-personal">
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="your@email.com" required maxLength={254} /></label>
        </div>
        <label>Subject<input name="subject" placeholder="What’s this about?" required maxLength={160} /></label>
        <label>Message<textarea name="message" rows={6} placeholder="Tell me about your project…" required maxLength={4000} /></label>
        <button className="button primary" type="submit">Email Me</button>
        <div role="status">{formError}</div>
      </form>
    </div>
  </Section>;
}

export function App() {
  const { scrollYProgress } = useScroll();
  const emailDialog = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [mailDraft, setMailDraft] = useState<MailDraft | null>(null);
  const copyStatusTimeout = useRef<number | undefined>(undefined);
  const emailDialogScrollPosition = useRef<{ x: number; y: number } | null>(null);

  function restoreEmailDialogScroll() {
    const position = emailDialogScrollPosition.current;
    if (!position) return;
    window.setTimeout(() => {
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(position.x, position.y);
      root.style.scrollBehavior = previousScrollBehavior;
      emailDialogScrollPosition.current = null;
    });
  }

  async function copyEmail() {
    window.clearTimeout(copyStatusTimeout.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email address copied.');
      copyStatusTimeout.current = window.setTimeout(() => setCopyStatus(''), 10_000);
    } catch {
      setCopyStatus('Copy unavailable. Select and copy the address above.');
    }
  }

  const recipient = encodeURIComponent(profile.email);
  const subject = encodeURIComponent(mailDraft?.subject ?? '');
  const body = encodeURIComponent(mailDraft ? `Name: ${mailDraft.name}\nEmail: ${mailDraft.email}\n\n${mailDraft.message}` : '');
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
  const outlookComposeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${recipient}&subject=${subject}&body=${body}`;

  return <OpenEmailDialog.Provider value={draft => {
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    emailDialogScrollPosition.current = { x: scrollX, y: scrollY };
    setMailDraft(draft ?? null);
    setCopyStatus('');
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    emailDialog.current?.showModal();
    window.scrollTo(scrollX, scrollY);
    root.style.scrollBehavior = previousScrollBehavior;
  }}>
    <a className="skip" href="#main">Skip to content</a>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <Header />
    <main className="shell" id="main">
      <Hero />
      <Section id="about" title="About me">
        <div className="about-grid grid gap-4 md:grid-cols-3">
          <article className="panel info md:col-span-2">
            <div className="about-intro">
              {profile.photo && <img className="profile-photo" src={assetUrl(profile.photo)} alt={profile.name} width={144} height={144} loading="lazy" />}
              <div>
                <h3>{profile.name}</h3>
                <p><strong>BSc in Computer Science (UG)</strong></p>
                <p>{profile.campus}, {profile.university}</p>
                <p>I’m a computer science undergraduate working toward a career in software engineering. I learn by building projects that put my coursework into practice. With TaskFlow, I’m exploring how a C++ backend connects to a web interface.</p>
                <p>I’m developing my skills in data structures, algorithms, and web development, and I’m interested in cybersecurity and artificial intelligence.</p>
              </div>
            </div>
          </article>
          <article className="panel info"><GraduationCap className="accent-icon" /><h3>{profile.university}</h3><p>{profile.campus} · {profile.title}</p></article>
          {profile.stats.map(stat => <article key={stat.label} className="panel info"><h3>{stat.value}</h3><p>{stat.label}</p></article>)}
        </div>
      </Section>
      <Skills /><Projects />
      <Section id="education" title="Education">
        <div className="timeline"><article className="panel info"><GraduationCap className="accent-icon" /><h3>{profile.university}</h3>
          <p>{profile.campus} · {education.degree}</p>
          <details><summary>Coursework and objectives</summary><Tags items={education.coursework} /><p>{education.objective}</p></details>
        </article></div>
      </Section>
      <Section id="credentials" title="Certifications and Achievements">
        <div className="grid gap-4 sm:grid-cols-2">{credentials.map(item => <article className="panel info" key={item.name}>
          {item.image ? <img className={item.kind === 'badge' ? 'credential-image credential-badge' : 'credential-image'} src={assetUrl(item.image)} loading="lazy" alt={`${item.name} ${item.kind ?? 'certificate'}`} /> : <Trophy className="accent-icon" />}
          <h3>{item.name}</h3>
          {item.issuer && <p className="credential-issuer">
            {issuerLogos[item.issuer] && <img src={assetUrl(issuerLogos[item.issuer])} alt="" width={54} height={36} loading="lazy" />}
            <span>{item.issuer}</span>
          </p>}
          {(item.date || item.id) && <p className="credential-meta">{[item.date, item.id].filter(Boolean).join(' · ')}</p>}
          {item.verificationCode && <p>On the verification page, enter <strong>{item.verificationCode}</strong> as the verification code.</p>}
          {item.instructors && <p>Taught by {item.instructors}</p>}
          <div className="flex flex-wrap gap-3">
            {item.image && item.kind !== 'badge' && <a href={assetUrl(item.image)} aria-label={`View ${item.kind ?? 'certificate'}: ${item.name}`}>View {item.kind ?? 'certificate'}</a>}
            {item.url && <a href={item.url} aria-label={`Verify credential: ${item.name}`}>Verify credential</a>}
          </div>
        </article>)}</div>
      </Section>
      <DeveloperActivity />
      <Section id="learning" title="Currently learning">
        <ol className="timeline grid gap-3">{learning.map(item => <li className="panel info" key={item.title}><h3>{item.title}</h3><p>{item.milestone}</p></li>)}</ol>
      </Section>
      <Contact />
    </main>
    <footer className="shell footer">
      <div><a className="brand" href="#home"><img className="site-logo" src={assetUrl('/site-logo.webp')} alt="" width={40} height={40} />{profile.name}</a><p>Designed with Purpose. Built with Code.</p><small>© {new Date().getFullYear()} {profile.name}</small></div>
      <div className="grid gap-3"><nav aria-label="Footer navigation" className="flex flex-wrap gap-3"><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a></nav><SocialLinks /></div>
      <a className="icon-button" href="#home" aria-label="Back to top"><ArrowUp /></a>
    </footer>
    {profile.email && <dialog ref={emailDialog} onClose={() => { window.clearTimeout(copyStatusTimeout.current); setCopyStatus(''); setMailDraft(null); restoreEmailDialogScroll(); }} className="email-dialog panel info" aria-labelledby="email-dialog-title" aria-describedby="email-recipient">
      <button type="button" className="email-dialog-close icon-button" aria-label="Close email dialog" onClick={() => emailDialog.current?.close()}><X /></button>
      <h3 id="email-dialog-title">{mailDraft ? 'Choose an email app' : 'Email address'}</h3>
      <div className="email-recipient-row">
        <p id="email-recipient">To: {profile.email}</p>
        <button type="button" className={`icon-button email-copy-button${copyStatus === 'Email address copied.' ? ' copied' : ''}`}
          aria-label={copyStatus === 'Email address copied.' ? 'Email address copied' : 'Copy email address'} onClick={copyEmail}>
          {copyStatus === 'Email address copied.' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </button>
      </div>
      {mailDraft && <p>Your message details will be added to a draft. Review it in your email app and press Send there.</p>}
      <div className="flex flex-wrap gap-2">
        {mailDraft && <>
          <a className="button email-app-button" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" onClick={() => emailDialog.current?.close()}><GmailIcon /> Open Gmail</a>
          <a className="button email-app-button" href={outlookComposeUrl} target="_blank" rel="noopener noreferrer" onClick={() => emailDialog.current?.close()}><OutlookIcon /> Open Outlook</a>
        </>}
      </div>
      <div role="status">{copyStatus}</div>
    </dialog>}
  </OpenEmailDialog.Provider>;
}
