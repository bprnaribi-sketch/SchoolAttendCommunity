import { useMemo, useState } from "react";

type Page = "dashboard" | "attendance" | "students" | "reports" | "settings";
type Status = "Present" | "Absent" | "Late";

type Student = {
  id: string;
  name: string;
  className: string;
  gender: string;
  status: Status;
  attendance: number;
};

const initialStudents: Student[] = [
  { id: "ST-2401", name: "Amara Okafor", className: "SS 2A", gender: "Female", status: "Present", attendance: 96 },
  { id: "ST-2402", name: "Daniel Mensah", className: "SS 2A", gender: "Male", status: "Present", attendance: 92 },
  { id: "ST-2403", name: "Fatima Bello", className: "SS 2A", gender: "Female", status: "Late", attendance: 88 },
  { id: "ST-2404", name: "Samuel Adeyemi", className: "SS 2A", gender: "Male", status: "Absent", attendance: 79 },
  { id: "ST-2405", name: "Zainab Ibrahim", className: "SS 2A", gender: "Female", status: "Present", attendance: 98 },
  { id: "ST-2406", name: "Michael Asante", className: "SS 2A", gender: "Male", status: "Present", attendance: 91 },
  { id: "ST-2407", name: "Grace Nwosu", className: "SS 2A", gender: "Female", status: "Absent", attendance: 84 },
  { id: "ST-2408", name: "David Osei", className: "SS 2A", gender: "Male", status: "Present", attendance: 94 },
];

const recentRecords = [
  { className: "SS 2A", teacher: "Mrs. A. Williams", date: "Today, 8:15 AM", present: "42/45", rate: "93.3%" },
  { className: "SS 1B", teacher: "Mr. K. Mensah", date: "Today, 8:07 AM", present: "38/41", rate: "92.7%" },
  { className: "JS 3A", teacher: "Mrs. N. Ibrahim", date: "Today, 7:58 AM", present: "44/46", rate: "95.7%" },
  { className: "JS 2C", teacher: "Mr. D. Okoro", date: "Yesterday, 8:12 AM", present: "37/43", rate: "86.0%" },
];

const iconPaths: Record<string, React.ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
  check: <><path d="M20 6 9 17l-5-5"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
  download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 21h14"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  arrow: <><path d="m9 18 6-6-6-6"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-900/20">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 10 9-5 9 5-9 5-9-5Z"/><path d="M7 12.5V17c3 2.2 7 2.2 10 0v-4.5M21 10v6"/></svg>
      </div>
      {!compact && <div><div className="text-lg font-bold tracking-tight text-slate-900">Smart<span className="text-blue-600">Attend</span></div><div className="text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400">Greenfield Academy</div></div>}
    </div>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-blue-700 lg:flex lg:flex-col lg:justify-between lg:p-14">
        <div className="absolute -right-44 -top-44 h-[520px] w-[520px] rounded-full border-[80px] border-white/5" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-500/20" />
        <div className="relative flex items-center gap-3 text-white">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-blue-600"><Icon name="check" size={24}/></div>
          <div><div className="text-xl font-bold">SmartAttend</div><div className="text-xs text-blue-200">Greenfield Secondary School</div></div>
        </div>
        <div className="relative max-w-xl pb-16 text-white">
          <div className="mb-7 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 ring-1 ring-white/15">Simple. Accurate. Effortless.</div>
          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight">Attendance made smarter for every classroom.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-blue-100">Save valuable teaching time, identify attendance patterns, and help every student stay on track.</p>
        </div>
        <div className="relative flex gap-8 text-sm text-blue-200"><span>Secure access</span><span>Real-time insights</span><span>Easy reporting</span></div>
      </section>
      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-[430px]">
          <div className="mb-12 lg:hidden"><Logo /></div>
          <div className="mb-9">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Welcome back</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Sign in to your account</h2>
            <p className="mt-3 text-slate-500">Enter your details to access the school portal.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-5">
            <label className="block text-sm font-semibold text-slate-700">Username or email
              <input className="form-field mt-2" type="email" defaultValue="teacher@greenfield.edu" placeholder="you@school.edu" required />
            </label>
            <label className="block text-sm font-semibold text-slate-700">Password
              <div className="relative mt-2">
                <input style={{ boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.623 -0.0378409 -0.210628 / 0.1) 0px 0px 0px 4px, rgba(0, 0, 0, 0) 0px 0px 0px 0px" }} className="form-field pr-14" type={showPassword ? "text" : "password"} defaultValue="password123" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600">{showPassword ? "Hide" : "Show"}</button>
              </div>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-500 flex-row"><input type="checkbox" defaultChecked className="accent-blue-600"/> Remember me</label>
              <button type="button" className="font-semibold text-blue-600 hover:text-blue-700">Forgot password?</button>
            </div>
            <button className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Sign in to SmartAttend</button>
          </form>
          <p className="mt-10 text-center text-xs text-slate-400">Authorized staff access only · © 2025 Greenfield Academy</p>
        </div>
      </section>
    </main>
  );
}

const navItems: { id: Page; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "attendance", label: "Take Attendance", icon: "check" },
  { id: "students", label: "Students", icon: "users" },
  { id: "reports", label: "Attendance Reports", icon: "chart" },
  { id: "settings", label: "Settings", icon: "settings" },
];

function Sidebar({ page, setPage, onLogout, open, close }: { page: Page; setPage: (p: Page) => void; onLogout: () => void; open: boolean; close: () => void }) {
  return <>
    {open && <button onClick={close} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" aria-label="Close navigation" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="px-2 py-3"><Logo /></div>
      <nav className="mt-9 flex-1 space-y-1.5">
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.16em] text-slate-400">Main menu</p>
        {navItems.map(item => <button key={item.id} onClick={() => { setPage(item.id); close(); }} className={`nav-item ${page === item.id ? "nav-active" : ""}`}><Icon name={item.icon}/><span>{item.label}</span>{page === item.id && <span className="ml-auto"><Icon name="arrow" size={15}/></span>}</button>)}
      </nav>
      <div className="rounded-2xl bg-blue-50 p-4">
        <p className="text-xs font-semibold text-blue-900">Need help?</p><p className="mt-1 text-xs leading-5 text-blue-600">Contact the school ICT support team.</p>
      </div>
      <button onClick={onLogout} className="nav-item mt-3 text-slate-500 hover:bg-red-50 hover:text-red-600"><Icon name="logout"/><span>Logout</span></button>
    </aside>
  </>;
}

function Header({ title, onMenu }: { title: string; onMenu: () => void }) {
  return <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
    <div className="flex items-center gap-3"><button onClick={onMenu} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Icon name="menu"/></button><div><h1 className="font-bold text-slate-900 sm:text-lg">{title}</h1><p className="hidden text-xs text-slate-400 sm:block">Greenfield Secondary School</p></div></div>
    <div className="flex items-center gap-3">
      <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"><Icon name="bell" size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"/></button>
      <div className="hidden h-9 w-px bg-slate-200 sm:block"/>
      <div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">AW</div><div className="hidden sm:block"><p className="text-sm font-semibold text-slate-800">Amina Williams</p><p className="text-xs text-slate-400">Class Teacher · SS 2A</p></div></div>
    </div>
  </header>;
}

function StatCard({ label, value, note, tone, icon }: { label: string; value: string; note: string; tone: string; icon: string }) {
  return <div className="panel p-5"><div className="flex items-start justify-between"><div className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon name={icon}/></div><span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">Today</span></div><p className="mt-5 text-sm font-medium text-slate-500">{label}</p><div className="mt-1 flex items-end justify-between"><p className="text-3xl font-bold tracking-tight text-slate-900">{value}</p><p className="text-xs text-slate-400">{note}</p></div></div>;
}

function Dashboard({ setPage }: { setPage: (p: Page) => void }) {
  const bars = [78, 87, 92, 89, 94];
  return <div className="page-wrap">
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-sm font-medium text-blue-600">Monday, 17 February 2025</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Good morning, Amina</h2><p className="mt-2 text-sm text-slate-500">Here’s what’s happening with attendance today.</p></div><button onClick={() => setPage("attendance")} className="primary-btn"><Icon name="check" size={18}/>Take attendance</button></div>
    <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total Students" value="485" note="Across 12 classes" tone="bg-blue-50 text-blue-600" icon="users"/>
      <StatCard label="Present Today" value="442" note="91.1% of students" tone="bg-emerald-50 text-emerald-600" icon="check"/>
      <StatCard label="Absent Today" value="31" note="6.4% of students" tone="bg-red-50 text-red-500" icon="users"/>
      <StatCard label="Late Arrivals" value="12" note="2.5% of students" tone="bg-amber-50 text-amber-500" icon="clock"/>
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_.75fr]">
      <section className="panel p-5 sm:p-6">
        <div className="flex items-center justify-between"><div><h3 className="section-title">Weekly attendance</h3><p className="section-subtitle">Average attendance across all classes</p></div><select className="small-select"><option>This week</option><option>Last week</option></select></div>
        <div className="mt-7 flex h-56 items-end justify-between gap-3 border-b border-slate-200 px-2 sm:gap-7">
          {bars.map((height, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-bold text-slate-600">{height}%</span><div className="w-full max-w-12 rounded-t-lg bg-blue-500 transition hover:bg-blue-600" style={{ height: `${height}%` }}/><span className="pb-3 text-xs font-medium text-slate-400">{["Mon","Tue","Wed","Thu","Fri"][i]}</span></div>)}
        </div>
      </section>
      <section className="panel p-5 sm:p-6"><h3 className="section-title">Today’s overview</h3><p className="section-subtitle">Live attendance rate</p><div className="mx-auto mt-7 grid h-40 w-40 place-items-center rounded-full" style={{background: "conic-gradient(#2563eb 0 91.1%, #e2e8f0 91.1% 100%)"}}><div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center"><div><p className="text-3xl font-bold text-slate-900">91.1%</p><p className="text-xs text-slate-400">Attendance</p></div></div></div><div className="mt-6 flex justify-center gap-5 text-xs"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-blue-600"/>Present</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-slate-200"/>Other</span></div></section>
    </div>
    <section className="panel mt-5 overflow-hidden"><div className="flex items-center justify-between p-5 sm:p-6"><div><h3 className="section-title">Recent attendance records</h3><p className="section-subtitle">Latest submissions from teachers</p></div><button onClick={() => setPage("reports")} className="text-sm font-semibold text-blue-600">View reports</button></div><div className="table-scroll"><table><thead><tr><th>Class</th><th>Submitted by</th><th>Date & time</th><th>Present</th><th>Rate</th></tr></thead><tbody>{recentRecords.map(r => <tr key={r.className}><td><span className="font-semibold text-slate-800">{r.className}</span></td><td>{r.teacher}</td><td>{r.date}</td><td>{r.present}</td><td><span className="status-pill bg-emerald-50 text-emerald-700">{r.rate}</span></td></tr>)}</tbody></table></div></section>
  </div>;
}

function TakeAttendance({ students, setStudents }: { students: Student[]; setStudents: React.Dispatch<React.SetStateAction<Student[]>> }) {
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);
  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase()));
  const counts = students.reduce((a, s) => ({...a, [s.status]: a[s.status] + 1}), { Present: 0, Absent: 0, Late: 0 });
  const updateStatus = (id: string, status: Status) => setStudents(prev => prev.map(s => s.id === id ? {...s, status} : s));
  return <div className="page-wrap">
    <div><h2 className="page-title">Take attendance</h2><p className="page-subtitle">Mark and save today’s attendance for your class.</p></div>
    <section className="panel mt-7 p-5 sm:p-6"><div className="grid gap-4 md:grid-cols-3"><label className="field-label">Select class<select className="form-field mt-2"><option>SS 2A · 45 students</option><option>SS 2B · 42 students</option><option>SS 1A · 41 students</option></select></label><label className="field-label">Attendance date<input className="form-field mt-2" type="date" defaultValue="2025-02-17"/></label><div className="flex items-end"><div className="flex w-full items-center justify-between rounded-xl bg-blue-50 px-4 py-3.5 text-sm"><span className="text-blue-700">Class teacher</span><b className="text-blue-900">A. Williams</b></div></div></div></section>
    <div className="mt-5 grid grid-cols-3 gap-3"><div className="mini-stat text-emerald-600"><b>{counts.Present}</b><span>Present</span></div><div className="mini-stat text-red-500"><b>{counts.Absent}</b><span>Absent</span></div><div className="mini-stat text-amber-500"><b>{counts.Late}</b><span>Late</span></div></div>
    <section className="panel mt-5 overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="section-title">Student list</h3><p className="section-subtitle">{students.length} students enrolled in SS 2A</p></div><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={17}/></span><input value={search} onChange={e => setSearch(e.target.value)} className="form-field py-2.5 pl-10 sm:w-72" placeholder="Search student or ID"/></div></div>
      <div className="divide-y divide-slate-100">{filtered.map((student, i) => <div key={student.id} className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:px-6"><div className="flex items-center gap-3"><span className="hidden w-5 text-xs text-slate-400 sm:block">{i + 1}</span><div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{student.name.split(" ").map(n => n[0]).join("")}</div><div><p className="text-sm font-semibold text-slate-800">{student.name}</p><p className="text-xs text-slate-400">{student.id}</p></div></div><div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">{(["Present","Absent","Late"] as Status[]).map(status => <button key={status} onClick={() => { updateStatus(student.id, status); setSaved(false); }} className={`status-button ${student.status === status ? status.toLowerCase() : ""}`}>{status}</button>)}</div></div>)}</div>
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row sm:px-6"><p className="text-sm text-slate-500">{saved ? <span className="font-semibold text-emerald-600">Attendance saved successfully.</span> : "Review all entries before saving."}</p><button onClick={() => setSaved(true)} className="primary-btn w-full sm:w-auto"><Icon name="check" size={18}/>Save attendance</button></div>
    </section>
  </div>;
}

function Reports({ students }: { students: Student[] }) {
  const [period, setPeriod] = useState("Daily");
  return <div className="page-wrap"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h2 className="page-title">Attendance reports</h2><p className="page-subtitle">Monitor trends and export detailed student attendance.</p></div><button onClick={() => window.print()} className="secondary-btn"><Icon name="download" size={18}/>Download report</button></div>
    <div className="mt-7 flex w-fit rounded-xl bg-slate-200/70 p-1">{["Daily","Weekly","Monthly"].map(p => <button key={p} onClick={() => setPeriod(p)} className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${period === p ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"}`}>{p}</button>)}</div>
    <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_.6fr]"><section className="panel p-5 sm:p-6"><div className="flex items-start justify-between"><div><h3 className="section-title">{period} attendance overview</h3><p className="section-subtitle">SS 2A · {period === "Daily" ? "17 February 2025" : period === "Weekly" ? "10–17 February" : "February 2025"}</p></div><span className="status-pill bg-blue-50 text-blue-700">93.3% average</span></div><div className="mt-7 space-y-5">{[["Present",93,"bg-blue-600"],["Late",4,"bg-amber-400"],["Absent",3,"bg-red-400"]].map(([l,n,c]) => <div key={String(l)}><div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-600">{l}</span><b className="text-slate-800">{n}%</b></div><div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${c}`} style={{width: `${n}%`}}/></div></div>)}</div></section>
    <section className="panel p-5 sm:p-6"><h3 className="section-title">Requires attention</h3><p className="section-subtitle">Students below 85% attendance</p><div className="mt-5 space-y-4">{students.filter(s => s.attendance < 85).map(s => <div key={s.id} className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-xs font-bold text-red-500">{s.name.split(" ").map(n => n[0]).join("")}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-700">{s.name}</p><p className="text-xs text-slate-400">{s.id}</p></div><b className="text-sm text-red-500">{s.attendance}%</b></div>)}</div></section></div>
    <section className="panel mt-5 overflow-hidden"><div className="p-5 sm:p-6"><h3 className="section-title">Student attendance summary</h3><p className="section-subtitle">Individual attendance performance for SS 2A</p></div><div className="table-scroll"><table><thead><tr><th>Student</th><th>Student ID</th><th>Class</th><th>Today</th><th>Attendance</th></tr></thead><tbody>{students.map(s => <tr key={s.id}><td className="font-semibold text-slate-800">{s.name}</td><td>{s.id}</td><td>{s.className}</td><td><span className={`status-pill ${s.status === "Present" ? "bg-emerald-50 text-emerald-700" : s.status === "Absent" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700"}`}>{s.status}</span></td><td><div className="flex items-center gap-3"><div className="h-1.5 w-20 rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{width:`${s.attendance}%`}}/></div><b className="text-xs text-slate-700">{s.attendance}%</b></div></td></tr>)}</tbody></table></div></section>
  </div>;
}

function Students({ students, setStudents }: { students: Student[]; setStudents: React.Dispatch<React.SetStateAction<Student[]>> }) {
  const [modal, setModal] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => students.filter(s => `${s.name} ${s.id}`.toLowerCase().includes(query.toLowerCase())), [students, query]);
  function addStudent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    setStudents(p => [...p, {id: String(f.get("id")), name: String(f.get("name")), className: String(f.get("class")), gender: String(f.get("gender")), status: "Present", attendance: 100}]); setModal(false);
  }
  return <div className="page-wrap"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h2 className="page-title">Student management</h2><p className="page-subtitle">View, add, and update student information.</p></div><button onClick={() => setModal(true)} className="primary-btn"><Icon name="plus" size={18}/>Add new student</button></div>
    <section className="panel mt-7 overflow-hidden"><div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><h3 className="section-title">All students</h3><p className="section-subtitle">{students.length} students in your class</p></div><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={17}/></span><input value={query} onChange={e=>setQuery(e.target.value)} className="form-field py-2.5 pl-10 sm:w-72" placeholder="Search students"/></div></div><div className="table-scroll"><table><thead><tr><th>Student</th><th>Student ID</th><th>Class</th><th>Gender</th><th>Attendance</th><th>Action</th></tr></thead><tbody>{filtered.map(s => <tr key={s.id}><td><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">{s.name.split(" ").map(n=>n[0]).join("")}</div><b className="text-slate-800">{s.name}</b></div></td><td>{s.id}</td><td>{s.className}</td><td>{s.gender}</td><td><b className={s.attendance < 85 ? "text-red-500" : "text-emerald-600"}>{s.attendance}%</b></td><td><button className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600" aria-label={`Edit ${s.name}`}><Icon name="edit" size={17}/></button></td></tr>)}</tbody></table></div></section>
    {modal && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4"><div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><div><h3 className="text-xl font-bold text-slate-900">Add new student</h3><p className="mt-1 text-sm text-slate-500">Enter the student’s information below.</p></div><button onClick={()=>setModal(false)} className="text-2xl text-slate-400">×</button></div><form onSubmit={addStudent} className="mt-6 grid gap-4 sm:grid-cols-2"><label className="field-label sm:col-span-2">Student name<input required name="name" className="form-field mt-2" placeholder="Full name"/></label><label className="field-label">Student ID<input required name="id" className="form-field mt-2" placeholder="ST-2409"/></label><label className="field-label">Class<select name="class" className="form-field mt-2"><option>SS 2A</option><option>SS 2B</option><option>SS 1A</option></select></label><label className="field-label sm:col-span-2">Gender<select name="gender" className="form-field mt-2"><option>Female</option><option>Male</option></select></label><div className="mt-2 flex justify-end gap-3 sm:col-span-2"><button type="button" onClick={()=>setModal(false)} className="secondary-btn">Cancel</button><button className="primary-btn">Add student</button></div></form></div></div>}
  </div>;
}

function Settings() {
  return <div className="page-wrap"><div><h2 className="page-title">Settings</h2><p className="page-subtitle">Manage your profile and attendance preferences.</p></div><div className="mt-7 grid gap-5 lg:grid-cols-2"><section className="panel p-6"><h3 className="section-title">Profile information</h3><div className="mt-6 grid gap-4"><label className="field-label">Full name<input className="form-field mt-2" defaultValue="Amina Williams"/></label><label className="field-label">Email address<input className="form-field mt-2" defaultValue="teacher@greenfield.edu"/></label><label className="field-label">Assigned class<input className="form-field mt-2 bg-slate-50" defaultValue="SS 2A" disabled/></label><button className="primary-btn mt-2 w-fit">Save changes</button></div></section><section className="panel p-6"><h3 className="section-title">Attendance preferences</h3><div className="mt-6 space-y-5">{["Notify me when attendance is below 85%","Send a daily attendance summary","Highlight frequent late arrivals"].map((t,i)=><label key={t} className="flex items-center justify-between gap-4 text-sm font-medium text-slate-700"><span>{t}</span><input type="checkbox" defaultChecked={i<2} className="h-5 w-5 accent-blue-600"/></label>)}</div></section></div></div>;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [students, setStudents] = useState(initialStudents);
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  const titles: Record<Page,string> = {dashboard:"Dashboard",attendance:"Take Attendance",students:"Students",reports:"Attendance Reports",settings:"Settings"};
  return <div className="min-h-screen bg-slate-50 text-slate-800"><Sidebar page={page} setPage={setPage} onLogout={()=>setLoggedIn(false)} open={menuOpen} close={()=>setMenuOpen(false)}/><div className="lg:pl-[260px]"><Header title={titles[page]} onMenu={()=>setMenuOpen(true)}/><main>{page==="dashboard"&&<Dashboard setPage={setPage}/>} {page==="attendance"&&<TakeAttendance students={students} setStudents={setStudents}/>} {page==="students"&&<Students students={students} setStudents={setStudents}/>} {page==="reports"&&<Reports students={students}/>} {page==="settings"&&<Settings/>}</main></div></div>;
}
