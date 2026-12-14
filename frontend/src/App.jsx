import React, { useMemo, useState } from 'react';
import { authApi } from './services/api';
import {
  LayoutDashboard, GraduationCap, BookOpen, BrainCircuit, BriefcaseBusiness,
  FileUser, MessageSquareText, FlaskConical, Award, IdCard, Settings,
  Search, Bell, ChevronDown, ChevronLeft, ChevronRight, Menu, X, Sparkles,
  ArrowUpRight, ArrowRight, CalendarDays, Clock3, Target, TrendingUp,
  CircleCheck, CirclePlay, Plus, Filter, Download, Upload, Send, Bookmark,
  BookMarked, ClipboardList, Users, ChartNoAxesCombined, ShieldCheck,
  CircleHelp, LogOut, UserRound, Check, LockKeyhole, Mail, Eye, EyeOff
} from 'lucide-react';

const nav = [
  { label: 'Overview', items: [{ name: 'Dashboard', icon: LayoutDashboard }] },
  { label: 'YOUR LEARNING', items: [
    { name: 'Admission Hub', icon: GraduationCap }, { name: 'Student Hub', icon: BookOpen },
    { name: 'AI Learning Lab', icon: BrainCircuit }, { name: 'AI Intelligence', icon: ChartNoAxesCombined }
  ]},
  { label: 'YOUR FUTURE', items: [
    { name: 'Career Hub', icon: BriefcaseBusiness }, { name: 'Resume & Portfolio', icon: FileUser },
    { name: 'Interview Lab', icon: MessageSquareText }, { name: 'Research Hub', icon: FlaskConical },
    { name: 'Scholarships & Opportunities', icon: Award }, { name: 'Digital Skill Passport', icon: IdCard }
  ]},
  { label: 'PREFERENCES', items: [{ name: 'Settings', icon: Settings }] }
];

const moduleInfo = {
  'Admission Hub': { eyebrow: 'PLAN YOUR NEXT STEP', title: 'Find the right place to learn.', desc: 'Explore courses, understand eligibility and keep every admission task organised.', features: ['College & university finder', 'Course explorer', 'Eligibility checker', 'Admission calendar', 'Document checklist', 'Application tracker'], primary: 'Explore institutions' },
  'Student Hub': { eyebrow: 'YOUR ACADEMIC SPACE', title: 'Stay on top of your academics.', desc: 'Keep your academic records, attendance, assignments and goals in one organised place.', features: ['Academic records', 'Attendance overview', 'Assignments & submissions', 'Examinations & results', 'Academic goals', 'Student progress'], primary: 'View academic records' },
  'AI Learning Lab': { eyebrow: 'LEARN SMARTER', title: 'Make every study session count.', desc: 'A focused workspace for notes, practice, revision and personalised learning.', features: ['Notes-to-knowledge generator', 'PDF summariser', 'AI doubt solver', 'Smart exam & MCQ generator', 'Flashcards', 'Personalised learning paths'], primary: 'Open learning workspace' },
  'AI Intelligence': { eyebrow: 'UNDERSTAND YOUR PROGRESS', title: 'Turn learning data into direction.', desc: 'Understand progress patterns and identify areas where extra support may help.', features: ['Performance analytics', 'Subject-wise progress', 'Knowledge gap analysis', 'Learning recommendations', 'Academic recovery planner', 'Attendance insights'], primary: 'View intelligence' },
  'Career Hub': { eyebrow: 'BUILD YOUR FUTURE', title: 'Explore careers with clarity.', desc: 'Connect your interests and skills with career options and practical next steps.', features: ['Career recommendations', 'Skill gap analysis', 'Career roadmaps', 'Future skills explorer', 'Career path comparison', 'Project idea generator'], primary: 'Explore career paths' },
  'Resume & Portfolio': { eyebrow: 'SHOW WHAT YOU CAN DO', title: 'Present your skills with confidence.', desc: 'Organise your experience, projects and achievements into a clear professional profile.', features: ['Resume upload & review', 'ATS compatibility insights', 'Skills gap report', 'Resume improvement guidance', 'Portfolio builder', 'Digital skill passport'], primary: 'Build your profile' },
  'Interview Lab': { eyebrow: 'PRACTICE WITH PURPOSE', title: 'Prepare for the conversations ahead.', desc: 'Practise technical, HR and behavioural questions and review your answers.', features: ['Technical mock interview', 'HR interview practice', 'Behavioural questions', 'Answer feedback', 'Communication practice', 'Interview history'], primary: 'Start practice' },
  'Research Hub': { eyebrow: 'EXPLORE AND CREATE', title: 'Take your ideas further.', desc: 'Organise research, explore topics and develop your next academic project.', features: ['Research paper assistant', 'Paper summariser', 'Research topic discovery', 'Project idea generator', 'Academic resource finder', 'Research workspace'], primary: 'Open research space' },
  'Scholarships & Opportunities': { eyebrow: 'FIND YOUR OPPORTUNITY', title: 'Discover support for your journey.', desc: 'Explore scholarships and opportunities with eligibility details and source links.', features: ['Scholarship discovery', 'Eligibility guidance', 'Government scheme navigator', 'Opportunity bookmarks', 'Deadline tracker', 'Application checklist'], primary: 'Browse opportunities' },
  'Digital Skill Passport': { eyebrow: 'YOUR GROWTH, DOCUMENTED', title: 'Keep your achievements together.', desc: 'Build a clear record of skills, projects, learning milestones and credentials.', features: ['Skill profile', 'Project achievements', 'Certificate management', 'Verified credential status', 'Learning milestones', 'Shareable portfolio'], primary: 'View skill passport' },
  'Settings': { eyebrow: 'MAKE EDUHUB YOURS', title: 'Manage your account and preferences.', desc: 'Control your profile, security, notifications and accessibility preferences.', features: ['Profile settings', 'Account security', 'Notification preferences', 'Language preferences', 'Accessibility settings', 'Privacy controls'], primary: 'Edit preferences' }
};

const tasks = [
  { title: 'Complete your learning profile', meta: 'Career Hub · 10 min', tag: 'Getting started', color: 'blue' },
  { title: 'Review your weekly study goals', meta: 'AI Learning Lab · 5 min', tag: 'Today', color: 'purple' },
  { title: 'Explore scholarship opportunities', meta: 'Opportunities · 15 min', tag: 'This week', color: 'green' }
];

function App() {
  const [active, setActive] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [modal, setModal] = useState('');
  const [toast, setToast] = useState('');
  const [completed, setCompleted] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [authForm, setAuthForm] = useState({ full_name: '', email: '', password: '', role: 'STUDENT' });
  const [authBusy, setAuthBusy] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => { try { return JSON.parse(sessionStorage.getItem('eduhub_user') || 'null'); } catch { return null; } });
  const signOut = async () => {
    try { if (sessionStorage.getItem('eduhub_access_token')) await authApi.logout(); } catch { /* local session is still cleared */ }
    sessionStorage.removeItem('eduhub_access_token'); sessionStorage.removeItem('eduhub_user'); setCurrentUser(null); setShowProfile(false); notify('Signed out.');
  };
  const submitAuth = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      const response = modal === 'login' ? await authApi.login({ email: authForm.email, password: authForm.password }) : await authApi.register(authForm);
      const payload = response.data;
      sessionStorage.setItem('eduhub_access_token', payload.access_token);
      sessionStorage.setItem('eduhub_user', JSON.stringify(payload.user));
      setCurrentUser(payload.user); setModal('');
      notify(modal === 'login' ? 'Signed in successfully.' : 'Account created successfully.');
    } catch (error) { notify(error.message || 'Authentication failed. Check the backend connection.'); }
    finally { setAuthBusy(false); }
  };

  const allItems = nav.flatMap(g => g.items.map(i => i.name));
  const filtered = useMemo(() => allItems.filter(x => x.toLowerCase().includes(query.toLowerCase())), [query]);
  const notify = (message) => { setToast(message); window.clearTimeout(window.__eduToast); window.__eduToast = window.setTimeout(() => setToast(''), 2800); };
  const go = (name) => { setActive(name); setSidebarOpen(false); setQuery(''); };

  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'mobile-open' : ''} ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand-row">
        <div className="brand-mark"><GraduationCap size={22}/></div>
        {!collapsed && <div className="brand-name">EDU<span>HUB</span><small>LEARN · GROW · ACHIEVE</small></div>}
        <button className="icon-btn sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X size={18}/></button>
      </div>
      <div className="workspace-chip"><div className="workspace-avatar">S</div>{!collapsed && <><div><b>Student workspace</b><small>Personal account</small></div><ChevronDown size={15}/></>}</div>
      <nav className="side-nav">
        {nav.map(group => <div className="nav-group" key={group.label}>
          {!collapsed && <div className="nav-label">{group.label}</div>}
          {group.items.map(item => { const Icon = item.icon; return <button key={item.name} onClick={() => go(item.name)} className={`nav-item ${active === item.name ? 'active' : ''}`} title={collapsed ? item.name : ''}><Icon size={18}/>{!collapsed && <span>{item.name}</span>}{active === item.name && !collapsed && <span className="active-dot"/>}</button>; })}
        </div>)}
      </nav>
      {!collapsed && <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><b>Need a hand?</b><p>Visit the help centre for tips and guidance.</p><button onClick={() => notify('Help centre connection will be configured with the backend.')}>Visit help centre <ArrowUpRight size={14}/></button></div>
        <div className="sidebar-user"><div className="avatar">{(currentUser?.full_name || 'G').slice(0,1).toUpperCase()}</div><div className="user-meta"><b>{currentUser?.full_name || 'Guest user'}</b><small>{currentUser?.role || 'Not signed in'}</small></div><button className="icon-btn" onClick={() => setShowProfile(!showProfile)}><MoreDots/></button></div>
      </div>}
      <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar">{collapsed ? <ChevronRight size={17}/> : <ChevronLeft size={17}/>}</button>
    </aside>
    {sidebarOpen && <button className="mobile-scrim" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"/>}

    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-btn mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div></div>
        <div className="topbar-actions">
          <div className="top-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search EDUHUB..."/><kbd>⌘ K</kbd>{query && <div className="search-results">{filtered.length ? filtered.map(x => <button key={x} onClick={() => go(x)}>{x}<ArrowUpRight size={14}/></button>) : <p>No matching pages</p>}</div>}</div>
          <div className="top-action-wrap"><button className={`icon-btn notification-btn ${showNotifications ? 'selected' : ''}`} onClick={() => {setShowNotifications(!showNotifications);setShowProfile(false)}} aria-label="Notifications"><Bell size={19}/><i/></button>{showNotifications && <div className="popover-panel"><b>Notifications</b><p className="muted">You're all caught up.</p><div className="notification-line"><span className="notice-dot"/> Your EDUHUB workspace is ready to explore.</div></div>}</div>
          <div className="top-action-wrap"><button className="profile-trigger" onClick={() => {setShowProfile(!showProfile);setShowNotifications(false)}}><div className="avatar small">{(currentUser?.full_name || 'G').slice(0,1).toUpperCase()}</div><span>{currentUser?.full_name?.split(' ')[0] || 'Guest'}</span><ChevronDown size={15}/></button>{showProfile && <div className="popover-panel profile-pop"><b>{currentUser?.full_name || 'Guest account'}</b><p className="muted">{currentUser?.role || 'Public preview'}</p><button onClick={() => go('Settings')}><UserRound size={15}/> Account settings</button>{currentUser ? <button onClick={signOut}><LogOut size={15}/> Sign out</button> : <button onClick={() => setModal('login')}><LogOut size={15}/> Sign in</button>}</div>}</div>
        </div>
      </header>

      <div className="page-wrap">
        {active === 'Dashboard' ? <Dashboard user={currentUser} go={go} completed={completed} setCompleted={setCompleted} notify={notify}/> : <ModulePage name={active} notify={notify}/>}
        <footer className="footer"><span>© 2026 EDUHUB</span><span>Learn with direction. Grow with confidence.</span><div><button onClick={() => notify('Privacy policy will be published before launch.')}>Privacy</button><button onClick={() => notify('Terms will be published before launch.')}>Terms</button><button onClick={() => notify('Support connection is not configured yet.')}>Support</button></div></footer>
      </div>
    </main>
    {modal && <div className="modal-backdrop" onMouseDown={e => {if(e.target===e.currentTarget)setModal('')}}><div className="auth-modal"><button className="modal-x icon-btn" onClick={() => setModal('')}><X size={18}/></button><div className="brand-mark modal-mark"><GraduationCap size={22}/></div><h2>{modal === 'login' ? 'Welcome back' : 'Create your EDUHUB account'}</h2><p className="muted">{modal === 'login' ? 'Sign in to your secure workspace.' : 'Create a Student or Teacher account.'}</p>{modal === 'register' && <><label>Full name</label><div className="input-wrap"><UserRound size={16}/><input value={authForm.full_name} onChange={e => setAuthForm({...authForm, full_name:e.target.value})} placeholder="Your full name" autoComplete="name"/></div><label>Account role</label><div className="input-wrap"><Users size={16}/><select value={authForm.role} onChange={e => setAuthForm({...authForm, role:e.target.value})}><option value="STUDENT">Student</option><option value="TEACHER">Teacher / Mentor</option></select></div></>}<label>Email address</label><div className="input-wrap"><Mail size={16}/><input type="email" value={authForm.email} onChange={e => setAuthForm({...authForm,email:e.target.value})} placeholder="you@example.com" autoComplete="email"/></div><label>Password</label><div className="input-wrap"><LockKeyhole size={16}/><input type={showPassword ? 'text' : 'password'} value={authForm.password} onChange={e => setAuthForm({...authForm,password:e.target.value})} placeholder="At least 10 characters" autoComplete={modal === 'login' ? 'current-password' : 'new-password'}/><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div><button className="btn-primary full" disabled={authBusy} onClick={submitAuth}>{authBusy ? 'Please wait...' : modal === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={16}/></button><p className="auth-switch">{modal === 'login' ? 'New to EDUHUB?' : 'Already have an account?'} <button onClick={() => setModal(modal === 'login' ? 'register' : 'login')}>{modal === 'login' ? 'Create account' : 'Sign in'}</button></p></div></div>}
    {toast && <div className="toast"><CircleCheck size={17}/>{toast}</div>}
  </div>;
}

function MoreDots(){ return <span className="more-dots">•••</span>; }

function Dashboard({user, go, completed, setCompleted, notify}) {
  const toggle = (i) => setCompleted(old => old.includes(i) ? old.filter(x => x!==i) : [...old,i]);
  return <>
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR PERSONAL LEARNING SPACE</div><h1>Good morning, {user?.full_name?.split(' ')[0] || 'Learner'} <span className="wave">✦</span></h1><p className="welcome-sub">Your next step starts here. Keep learning, track your progress and build your future.</p></div><div className="date-pill"><CalendarDays size={16}/> Monday, 14 December 2026</div></section>
    <section className="hero-banner"><div className="hero-copy"><div className="hero-kicker"><Sparkles size={15}/> YOUR JOURNEY, ONE PLACE</div><h2>Make your ambitions<br/> <span>happen.</span></h2><p>Bring learning, opportunities and career preparation together in one clear workspace.</p><button className="btn-white" onClick={() => go('AI Learning Lab')}>Explore your learning space <ArrowRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-cap"><GraduationCap size={74} strokeWidth={1.2}/></div><div className="floating-card float-top"><Sparkles size={15}/> <span>Keep growing</span></div><div className="floating-card float-bottom"><Target size={16}/><span>One goal at a time</span></div><div className="hero-dot dot-a"/><div className="hero-dot dot-b"/></div></section>
    <section className="section-head"><div><h2>Your overview</h2><p>A quick look at your learning workspace.</p></div><button className="text-link" onClick={() => go('Student Hub')}>View academic space <ArrowRight size={15}/></button></section>
    <section className="stats-grid">
      <StatCard icon={BookOpen} label="Learning modules" value="Explore" note="Your learning workspace" tone="blue"/>
      <StatCard icon={Target} label="Weekly goals" value="Set goals" note="Build a steady routine" tone="violet"/>
      <StatCard icon={TrendingUp} label="Career journey" value="Get started" note="Explore future pathways" tone="cyan"/>
      <StatCard icon={Award} label="Opportunities" value="Discover" note="Find scholarships & more" tone="mint"/>
    </section>
    <section className="content-grid">
      <div className="panel tasks-panel"><div className="panel-heading"><div><h3>Your next steps</h3><p>Small actions that move you forward.</p></div><button className="icon-btn" onClick={() => notify('Your task list is ready for backend integration.')}><ArrowUpRight size={17}/></button></div><div className="task-list">{tasks.map((task,i)=><div className={`task-row ${completed.includes(i) ? 'task-done' : ''}`} key={task.title}><button className={`task-check ${completed.includes(i) ? 'checked' : ''}`} onClick={() => toggle(i)} aria-label="Mark task complete">{completed.includes(i) && <Check size={13}/>}</button><div className="task-text"><b>{task.title}</b><small>{task.meta}</small></div><span className={`task-tag ${task.color}`}>{completed.includes(i) ? 'Completed' : task.tag}</span></div>)}</div><button className="panel-bottom-link" onClick={() => go('Student Hub')}>View your tasks <ArrowRight size={15}/></button></div>
      <div className="panel quick-panel"><div className="panel-heading"><div><h3>Quick access</h3><p>Jump back into a workspace.</p></div></div><div className="quick-grid"><QuickLink icon={BrainCircuit} title="AI Learning Lab" desc="Study & practise" onClick={() => go('AI Learning Lab')}/><QuickLink icon={BriefcaseBusiness} title="Career Hub" desc="Explore pathways" onClick={() => go('Career Hub')}/><QuickLink icon={FileUser} title="Resume & Portfolio" desc="Show your skills" onClick={() => go('Resume & Portfolio')}/><QuickLink icon={Award} title="Opportunities" desc="Find support" onClick={() => go('Scholarships & Opportunities')}/></div></div>
    </section>
    <section className="bottom-grid"><div className="panel journey-panel"><div className="panel-heading"><div><h3>Your learning journey</h3><p>Choose an area to start exploring.</p></div></div><div className="journey-list"><JourneyItem number="01" title="Learn with purpose" desc="Notes, practice, study plans and doubt support." onClick={() => go('AI Learning Lab')}/><JourneyItem number="02" title="Understand your progress" desc="Review academic activity and improvement areas." onClick={() => go('AI Intelligence')}/><JourneyItem number="03" title="Prepare for what's next" desc="Build skills, a portfolio and career direction." onClick={() => go('Career Hub')}/></div></div><div className="blue-note"><div className="note-icon"><Sparkles size={20}/></div><span className="note-label">A NOTE FROM EDUHUB</span><h3>Your journey is unique.</h3><p>Use EDUHUB to organise your next steps. Your progress is built through consistent learning, practice and exploration.</p><button onClick={() => go('Digital Skill Passport')}>See your growth space <ArrowRight size={15}/></button><div className="note-decoration">✳</div></div></section>
  </>;
}

function StatCard({icon:Icon,label,value,note,tone}){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>}
function QuickLink({icon:Icon,title,desc,onClick}){return <button className="quick-link" onClick={onClick}><span className="quick-icon"><Icon size={18}/></span><span><b>{title}</b><small>{desc}</small></span><ArrowUpRight size={15} className="quick-arrow"/></button>}
function JourneyItem({number,title,desc,onClick}){return <button className="journey-item" onClick={onClick}><span className="journey-number">{number}</span><span className="journey-copy"><b>{title}</b><small>{desc}</small></span><ArrowRight size={16}/></button>}

function ModulePage({name,notify}) {
  const data = moduleInfo[name] || moduleInfo['Student Hub'];
  const [selected, setSelected] = useState('All');
  return <>
    <div className="module-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> {data.eyebrow}</div><h1>{data.title}</h1><p>{data.desc}</p></div><button className="btn-primary" onClick={() => notify('This feature needs its secure backend integration before it can run.')}>{data.primary} <ArrowRight size={16}/></button></div>
    <div className="module-banner"><div className="module-banner-icon"><Sparkles size={22}/></div><div><b>A workspace designed around your next step</b><p>Choose a tool below to explore what this area can help you organise.</p></div><span className="preview-badge">WORKSPACE PREVIEW</span></div>
    <div className="section-head module-section-head"><div><h2>Explore this workspace</h2><p>Tools and resources available in {name}.</p></div><div className="filter-control"><Filter size={15}/><select value={selected} onChange={e => setSelected(e.target.value)}><option>All</option><option>Getting started</option><option>Planning</option><option>Progress</option></select></div></div>
    <div className="feature-grid">{data.features.map((feature,i)=><button className="feature-card" key={feature} onClick={() => notify(`${feature}: connect the relevant API/service to enable this feature.`)}><div className={`feature-icon feature-${i%5}`}>{featureIcon(i)}</div><div className="feature-card-copy"><b>{feature}</b><p>{featureDescription(feature)}</p></div><span className="feature-arrow"><ArrowUpRight size={16}/></span></button>)}</div>
    <div className="module-info-grid"><div className="panel info-panel"><div className="panel-heading"><div><h3>Designed to work together</h3><p>Keep your learning and career activities connected.</p></div><div className="small-spark"><Sparkles size={17}/></div></div><div className="info-points"><div><CircleCheck size={17}/><span>One organised workspace for related activities.</span></div><div><CircleCheck size={17}/><span>Clear status, progress and next-step indicators.</span></div><div><CircleCheck size={17}/><span>Designed for desktop, tablet and mobile screens.</span></div></div></div><div className="integration-card"><div className="integration-top"><ShieldCheck size={18}/><span>INTEGRATION STATUS</span></div><h3>Ready for cloud services</h3><p>AI generation, account data, uploads and saved records will become active after backend and provider configuration.</p><span className="status-pill"><i/> Backend connection pending</span></div></div>
  </>;
}
function featureIcon(i){const icons=[<BookOpen size={19}/>,<ClipboardList size={19}/>,<Target size={19}/>,<ChartNoAxesCombined size={19}/>,<Sparkles size={19}/>,<Users size={19}/>];return icons[i%icons.length]}
function featureDescription(name){const map={'College & university finder':'Explore institutions and organise your shortlist.','Course explorer':'Compare study areas and course information.','Eligibility checker':'Review criteria using verified information.','Admission calendar':'Keep important dates in one place.','Document checklist':'Track documents required for applications.','Application tracker':'Organise application status and next actions.','Notes-to-knowledge generator':'Turn study material into structured revision notes.','PDF summariser':'Create concise summaries from your documents.','AI doubt solver':'Work through questions with guided explanations.','Smart exam & MCQ generator':'Prepare practice questions by topic and difficulty.','Flashcards':'Create focused revision cards.','Personalised learning paths':'Organise topics into a practical study roadmap.'};return map[name]||`A focused space to manage ${name.toLowerCase()} and your next steps.`}

export default App;
