
import { useState } from 'react'
import {
  Home, MessageCircle, MapPin, AlertTriangle, Megaphone,
  Bell, Users, Settings, Search, ArrowUpRight, TrendingUp,
  CheckCircle2, Menu, X, ChevronRight, ShieldCheck
} from 'lucide-react'

import Interactions from './pages/Interactions'
import Issues from './pages/Issues'
import LocalMap from './pages/LocalMap'

const navItems = [
  { name: 'Dashboard', icon: Home },
  { name: 'Interactions', icon: MessageCircle },
  { name: 'Local Map', icon: MapPin },
  { name: 'Community Issues', icon: AlertTriangle },
  { name: 'Announcements', icon: Megaphone },
  { name: 'Notifications', icon: Bell, count: 3 },
  { name: 'Members', icon: Users },
]

function App() {
  const [active, setActive] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)

  const stats = [
    { label: 'Community members', value: '2,480', change: '+12.5%', icon: Users, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Active discussions', value: '186', change: '+8.2%', icon: MessageCircle, color: 'bg-violet-50 text-violet-600' },
    { label: 'Issues resolved', value: '64', change: '+18.4%', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Local resources', value: '128', change: '+6.7%', icon: MapPin, color: 'bg-orange-50 text-orange-600' },
  ]

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800">

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">N</div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                nexus<span className="text-indigo-600">.</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
                Community network
              </p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-6">
          <div className="rounded-2xl bg-indigo-50 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">II</div>
              <div>
                <p className="text-sm font-bold text-slate-800">IIIT Bhopal</p>
                <p className="text-xs text-slate-500">Your community</p>
              </div>
              <ChevronRight size={16} className="ml-auto text-slate-400" />
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.8px] text-slate-400">
            Workspace
          </p>

          {navItems.map(({ name, icon: Icon, count }) => (
            <button
              key={name}
              onClick={() => {
                setActive(name)
                setMobileOpen(false)
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                active === name
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon size={18} />
              <span>{name}</span>
              {count && (
                <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${
                  active === name ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  {count}
                </span>
              )}
            </button>
          ))}

          <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-[1.8px] text-slate-400">
            Personal
          </p>

          <button
            onClick={() => setActive('Settings')}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${
              active === 'Settings'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Settings size={18} /> Settings
          </button>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">KM</div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-800">Kushagra Mathur</p>
              <p className="text-xs text-slate-400">Community member</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu size={22} />
            </button>
            <div>
              <p className="text-xs font-medium text-slate-400">IIIT Bhopal community</p>
              <h2 className="text-lg font-extrabold text-slate-900">{active}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={16} className="text-slate-400" />
              <input placeholder="Search Nexus..." className="w-36 bg-transparent text-sm outline-none" />
            </div>
            <button
              onClick={() => setActive('Notifications')}
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
            </button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700 sm:flex">
              KM
            </div>
          </div>
        </header>

        {active === 'Interactions' && (
          <div className="p-5 md:p-8"><Interactions /></div>
        )}

        {active === 'Community Issues' && (
          <div className="p-5 md:p-8"><Issues /></div>
        )}

        {active === 'Local Map' && (
          <div className="p-5 md:p-8"><LocalMap /></div>
        )}

        {active === 'Dashboard' && (
          <div className="mx-auto max-w-[1500px] p-5 md:p-8">
            <section className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-7 text-white md:p-9">
              <div className="relative z-10 max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  IIIT Bhopal community
                </div>
                <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                  Your community.<br />Your network. Your space.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-indigo-100">
                  Connect with people, discover local resources and solve shared problems — all in one place.
                </p>
                <button
                  onClick={() => setActive('Interactions')}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700"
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
              {stats.map(({ label, value, change, icon: Icon, color }) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                      <Icon size={21} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <TrendingUp size={13} /> {change}
                    </span>
                  </div>
                  <p className="mt-4 text-2xl font-extrabold text-slate-900">{value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{label}</p>
                </div>
              ))}
            </section>

            <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_340px]">
              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-extrabold text-slate-900">Explore your community</h3>
                <p className="mt-1 text-sm text-slate-500">Everything happening around IIIT Bhopal.</p>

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
                      className="flex items-start gap-3 rounded-xl border border-slate-100 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50"
                    >
                      <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Icon size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                      </div>
                      <ChevronRight size={16} className="ml-auto shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              </section>

              <aside className="space-y-6">
                <section className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-extrabold text-slate-900">Latest announcements</h3>
                  <div className="mt-4 space-y-4">
                    <div className="border-l-2 border-indigo-500 pl-3">
                      <span className="text-[10px] font-bold uppercase text-indigo-600">Important</span>
                      <p className="mt-1 text-sm font-bold text-slate-800">End-semester examination schedule</p>
                      <p className="mt-1 text-xs text-slate-400">Academic Office · Demo notice</p>
                    </div>
                    <div className="border-l-2 border-emerald-500 pl-3">
                      <span className="text-[10px] font-bold uppercase text-emerald-600">Event</span>
                      <p className="mt-1 text-sm font-bold text-slate-800">Campus innovation meetup</p>
                      <p className="mt-1 text-xs text-slate-400">Student Council · Demo notice</p>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl bg-slate-900 p-5 text-white">
                  <div className="flex items-center gap-2 text-indigo-300">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold uppercase tracking-wider">Community first</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold">Better communities start together.</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    Share resources, raise concerns and make your campus a better place for everyone.
                  </p>
                </section>
              </aside>
            </div>

            <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
              Nexus · Your community. Your network. Your space. · Demo prototype
            </footer>
          </div>
        )}

        {!['Dashboard', 'Interactions', 'Community Issues', 'Local Map'].includes(active) && (
          <div className="mx-auto max-w-5xl p-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-extrabold text-slate-900">{active}</h3>
              <p className="mt-2 text-sm text-slate-500">
                This section is coming soon. We're building it next!
              </p>
              <button
                onClick={() => setActive('Dashboard')}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white"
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
