
import { useState } from 'react'
import {
  AlertTriangle, Plus, ThumbsUp, MapPin, Clock,
  X, CheckCircle2, Filter
} from 'lucide-react'

const initialIssues = [
  {
    id: 1,
    title: 'Water supply interruption in Hostel Block B',
    category: 'Water & Sanitation',
    location: 'Hostel Block B',
    description: 'Water supply has been irregular since morning. Several students are affected.',
    status: 'Under review',
    supporters: 42,
    time: '2 hours ago',
  },
  {
    id: 2,
    title: 'Streetlight not working near academic block',
    category: 'Infrastructure',
    location: 'Academic Block',
    description: 'The streetlight near the entrance is not working, making the area difficult to navigate at night.',
    status: 'Action in progress',
    supporters: 28,
    time: 'Yesterday',
  },
  {
    id: 3,
    title: 'Wi-Fi connectivity issues in Library',
    category: 'Connectivity',
    location: 'Central Library',
    description: 'Internet connection keeps disconnecting in the reading area.',
    status: 'Reported',
    supporters: 19,
    time: 'Yesterday',
  },
]

const statuses = ['All', 'Reported', 'Under review', 'Action in progress', 'Resolved']

const statusColors = {
  Reported: 'bg-rose-100 text-rose-700',
  'Under review': 'bg-amber-100 text-amber-700',
  'Action in progress': 'bg-blue-100 text-blue-700',
  Resolved: 'bg-emerald-100 text-emerald-700',
}

export default function Issues() {
  const [issues, setIssues] = useState(initialIssues)
  const [filter, setFilter] = useState('All')
  const [supported, setSupported] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Infrastructure')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')

  const reportIssue = (e) => {
    e.preventDefault()

    const newIssue = {
      id: Date.now(),
      title,
      category,
      location,
      description,
      status: 'Reported',
      supporters: 1,
      time: 'Just now',
    }

    setIssues(prev => [newIssue, ...prev])
    setTitle('')
    setLocation('')
    setDescription('')
    setCategory('Infrastructure')
    setShowForm(false)
  }

  const toggleSupport = (id) => {
    const alreadySupported = supported.includes(id)

    setSupported(prev =>
      alreadySupported ? prev.filter(x => x !== id) : [...prev, id]
    )

    setIssues(prev => prev.map(issue =>
      issue.id === id
        ? { ...issue, supporters: issue.supporters + (alreadySupported ? -1 : 1) }
        : issue
    ))
  }

  const visibleIssues = issues.filter(issue =>
    filter === 'All' || issue.status === filter
  )

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Community issues</h2>
          <p className="mt-1 text-sm text-slate-500">
            Raise concerns, support others and work towards solutions.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
        >
          <Plus size={18} /> Report an issue
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ['Total reports', issues.length],
          ['Reported', issues.filter(i => i.status === 'Reported').length],
          ['In progress', issues.filter(i => i.status === 'Action in progress').length],
          ['Resolved', issues.filter(i => i.status === 'Resolved').length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-2xl font-extrabold text-slate-900">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={reportIssue} className="space-y-4 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Report a community issue</h3>
            <button type="button" onClick={() => setShowForm(false)}>
              <X size={20} />
            </button>
          </div>

          <input
            required
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Issue title"
            className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
          />

          <div className="grid gap-4 md:grid-cols-2">
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm"
            >
              <option>Infrastructure</option>
              <option>Water & Sanitation</option>
              <option>Connectivity</option>
              <option>Safety</option>
              <option>Cleanliness</option>
              <option>Other</option>
            </select>

            <input
              required
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Location of issue"
              className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <textarea
            required
            rows={4}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe the problem and who is affected..."
            className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"
          />

          <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">
            Submit report
          </button>
        </form>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Filter size={17} className="mr-1 text-slate-400" />
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-full px-4 py-2 text-xs font-bold ${
              filter === status
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-500 hover:border-indigo-300'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {visibleIssues.map(issue => (
        <article key={issue.id} className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
              <AlertTriangle size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-indigo-600">{issue.category}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${statusColors[issue.status]}`}>
                  {issue.status}
                </span>
              </div>

              <h3 className="mt-2 text-base font-extrabold text-slate-900">{issue.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{issue.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MapPin size={14} />{issue.location}</span>
                <span className="flex items-center gap-1"><Clock size={14} />{issue.time}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <button
                  onClick={() => toggleSupport(issue.id)}
                  className={`flex items-center gap-2 text-xs font-bold ${
                    supported.includes(issue.id) ? 'text-indigo-700' : 'text-slate-500 hover:text-indigo-600'
                  }`}
                >
                  <ThumbsUp size={16} />
                  {issue.supporters} people affected
                  {supported.includes(issue.id) ? ' · Supported' : ' · I am affected'}
                </button>

                {issue.status === 'Resolved' && (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                    <CheckCircle2 size={15} /> Resolved
                  </span>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}

      {visibleIssues.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
          No issues in this category.
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Demonstration data · Reports are not submitted to real authorities.
      </p>
    </div>
  )
}
