
import { useState } from 'react'
import {
  Home, MessageCircle, MapPin, AlertTriangle, Megaphone,
  Bell, Users, Settings, Search, ArrowUpRight, TrendingUp,
  CheckCircle2, Menu, X, ChevronRight, ShieldCheck,
  LogOut, LockKeyhole, Mail
} from 'lucide-react'

import Interactions from './pages/Interactions'
import Issues from './pages/Issues'
import LocalMap from './pages/LocalMap'

const DEMO_EMAIL = 'demo@nexus.com'
const DEMO_PASSWORD = 'Nexus@2026'

const navItems = [
  { name: 'Dashboard', icon: Home },
  { name: 'Interactions', icon: MessageCircle },
  { name: 'Local Map', icon: MapPin },
  { name: 'Community Issues', icon: AlertTriangle },
  { name: 'Announcements', icon: Megaphone },
  { name: 'Notifications', icon: Bell, count: 3 },
  { name: 'Members', icon: Users },
]

function Login({ onLogin }) {
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      localStorage.setItem('nexus-demo-auth', 'true')
      onLogin()
    } else {
      setError('Invalid demo credentials. Please try again.')
    }
  }

  return (
    <main className="nexus-login min-h-screen bg-white text-black">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="flex flex-col justify-between p-7 sm:p-12 lg:p-16">
          <div className="text-3xl font-black tracking-tight">
            nexus<span className="text-gray-400">.</span>
          </div>

          <div className="mx-auto w-full max-w-md py-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
              IIIT Bhopal Community
            </p>

            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              Welcome back.
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Sign in to connect with your community, discover resources
              and stay informed.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email address
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3 focus-within:border-black">
                  <Mail size={18} className="text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3 focus-within:border-black">
                  <LockKeyhole size={18} className="text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-black px-5 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                Sign in to Nexus <ArrowUpRight className="ml-2 inline" size={17} />
              </button>
            </form>

            <div className="mt-7 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Demo access credentials
              </p>
              <p className="mt-3 text-sm text-gray-700">
                Email: <strong>{DEMO_EMAIL}</strong>
              </p>
              <p className="mt-1 text-sm text-gray-700">
                Password: <strong>{DEMO_PASSWORD}</strong>
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            © 2026 Nexus · Your community. Your network. Your space.
          </p>
        </section>

        <section className="relative hidden flex-col justify-between overflow-hidden bg-black p-12 text-white lg:flex">
          <div className="relative z-10">
            <p className="text-sm font-semibold tracking-widest text-gray-400">
              YOUR COMMUNITY. YOUR NETWORK. YOUR SPACE.
            </p>
          </div>

          <div className="relative z-10 max-w-lg">
            <h2 className="text-5xl font-black leading-tight">
              One community.
              <br />
              Endless possibilities.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-gray-400">
              A shared digital space to connect with people, discover
              local resources and solve problems together.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full border border-white/10" />

          <p className="relative z-10 text-xs text-gray-500">
            Built for communities, starting with IIIT Bhopal.
          </p>
        </section>
      </div>
    </main>
  )
}

function App() {
  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem('nexus-demo-auth') === 'true'
  )
  const [active, setActive] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)

  const logout = () => {
    localStorage.removeItem('nexus-demo-auth')
    setAuthenticated(false)
    setActive('Dashboard')
  }

  if (!authenticated) {
    return <Login onLogin={() => setAuthenticated(true)} />
  }

  const stats = [
    { label: 'Community members', value: '2,480', change: '+12.5%', icon: Users },
    { label: 'Active discussions', value: '186', change: '+8.2%', icon: MessageCircle },
    { label: 'Issues resolved', value: '64', change: '+18.4%', icon: CheckCircle2 },
    { label: 'Local resources', value: '128', change: '+6.7%', icon: MapPin },
  ]

  const goTo = (page) => {
    setActive(page)
    setMobileOpen(false)
  }

  return (
    <div className="nexus-app min-h-screen bg-white text-black">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-xl font-bold text-white">
              N
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">
                nexus.
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                Community network
              </p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-6">
          <div className="rounded-2xl bg-gray-100 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-sm font-bold text-white">
                II
              </div>
              <div>
                <p className="text-sm font-bold">IIIT Bhopal</p>
                <p className="text-xs text-gray-500">Your community</p>
              </div>
              <ChevronRight size={16} className="ml-auto text-gray-400" />
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Workspace
          </p>

          {navItems.map(({ name, icon: Icon, count }) => (
            <button
              key={name}
              onClick={() => goTo(name)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                active === name
                  ? 'bg-black text-white'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-black'
              }`}
            >
              <Icon size={18} />
              <span>{name}</span>
              {count && (
                <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${
                  active === name ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
                }`}>
                  {count}
                </span>
              )}
            </button>
          ))}

          <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Personal
          </p>

          <button
            onClick={() => goTo('Settings')}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${
              active === 'Settings' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <Settings size={18} /> Settings
          </button>
        </nav>

        <div className="border-t border-gray-100 p-4">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
              KM
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">Kushagra Mathur</p>
              <p className="text-xs text-gray-400">Demo member</p>
            </div>
            <button onClick={logout} title="Log out" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-black">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white/95 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu size={22} />
            </button>
            <div>
              <p className="text-xs font-medium text-gray-400">IIIT Bhopal community</p>
              <h2 className="text-lg font-extrabold">{active}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 md:flex">
              <Search size={16} className="text-gray-400" />
              <input placeholder="Search Nexus..." className="w-36 bg-transparent text-sm outline-none" />
            </div>
            <button
              onClick={() => setActive('Notifications')}
              className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-black" />
            </button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-bold text-white sm:flex">
              KM
            </div>
          </div>
        </header>

        {active === 'Interactions' && <div className="p-5 md:p-8"><Interactions /></div>}
        {active === 'Community Issues' && <div className="p-5 md:p-8"><Issues /></div>}
        {active === 'Local Map' && <div className="p-5 md:p-8"><LocalMap /></div>}

        {active === 'Dashboard' && (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <section className="relative mb-7 overflow-hidden rounded-3xl bg-black p-7 text-white md:p-9">
              <div className="relative z-10 max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  IIIT Bhopal community
                </div>
                <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                  Your community.<br />Your network. Your space.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-gray-300">
                  Connect with people, discover local resources and solve shared problems — all in one place.
                </p>
                <button
                  onClick={() => setActive('Interactions')}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black"
                >
                  Explore community <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="pointer-events-none absolute -right-12 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-40 right-40 h-80 w-80 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute right-16 top-10 hidden h-40 w-40 items-center justify-center rounded-[36px] border border-white/20 bg-white/10 lg:flex">
                <Users size={75} className="text-white/70" />
              </div>
            </section>

            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value, change, icon: Icon }) => (
                <div key={label} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-black">
                      <Icon size={21} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-gray-500">
                      <TrendingUp size={13} /> {change}
                    </span>
                  </div>
                  <p className="mt-4 text-2xl font-extrabold">{value}</p>
                  <p className="mt-1 text-xs font-medium text-gray-400">{label}</p>
                </div>
              ))}
            </section>

            <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_340px]">
              <section className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-extrabold">Explore your community</h3>
                <p className="mt-1 text-sm text-gray-500">Everything happening around IIIT Bhopal.</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    { title: 'Community interactions', desc: 'Share ideas and connect with members.', page: 'Interactions', icon: MessageCircle },
                    { title: 'Community issues', desc: 'Report shared problems and support others.', page: 'Community Issues', icon: AlertTriangle },
                    { title: 'Local map', desc: 'Discover useful campus resources.', page: 'Local Map', icon: MapPin },
                    { title: 'Announcements', desc: 'Stay updated with community notices.', page: 'Announcements', icon: Megaphone },
                  ].map(({ title, desc, page, icon: Icon }) => (
                    <button
                      key={page}
                      onClick={() => setActive(page)}
                      className="flex items-start gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:bg-gray-50"
                    >
                      <div className="rounded-xl bg-gray-100 p-3 text-black"><Icon size={20} /></div>
                      <div>
                        <p className="text-sm font-bold">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">{desc}</p>
                      </div>
                      <ChevronRight size={16} className="ml-auto shrink-0 text-gray-400" />
                    </button>
                  ))}
                </div>
              </section>

              <aside className="space-y-6">
                <section className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="font-extrabold">Latest announcements</h3>
                  <div className="mt-4 space-y-4">
                    <div className="border-l-2 border-black pl-3">
                      <span className="text-[10px] font-bold uppercase text-gray-500">Important</span>
                      <p className="mt-1 text-sm font-bold">End-semester examination schedule</p>
                      <p className="mt-1 text-xs text-gray-400">Academic Office · Demo notice</p>
                    </div>
                    <div className="border-l-2 border-gray-300 pl-3">
                      <span className="text-[10px] font-bold uppercase text-gray-500">Event</span>
                      <p className="mt-1 text-sm font-bold">Campus innovation meetup</p>
                      <p className="mt-1 text-xs text-gray-400">Student Council · Demo notice</p>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl bg-black p-5 text-white">
                  <div className="flex items-center gap-2 text-gray-300">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">Community first</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold">Better communities start together.</h3>
                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Share resources, raise concerns and make your campus a better place for everyone.
                  </p>
                </section>
              </aside>
            </div>

            <footer className="mt-10 border-t border-gray-200 py-6 text-center text-xs text-gray-400">
              Nexus · Your community. Your network. Your space. · Demo prototype
            </footer>
          </div>
        )}

        {!['Dashboard', 'Interactions', 'Community Issues', 'Local Map'].includes(active) && (
          <div className="mx-auto max-w-5xl p-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-xl font-extrabold">{active}</h3>
              <p className="mt-2 text-sm text-gray-500">
                This section is coming soon. We're building it next!
              </p>
              <button
                onClick={() => setActive('Dashboard')}
                className="mt-5 rounded-xl bg-black px-5 py-3 text-sm font-bold text-white"
              >
                Back to dashboard
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
