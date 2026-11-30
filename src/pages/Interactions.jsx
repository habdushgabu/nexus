
import { useState } from 'react'
import { MessageCircle, Heart, Plus, Search, Send, X } from 'lucide-react'

const initialPosts = [
  {
    id: 1,
    name: 'Aarav Sharma',
    initials: 'AS',
    category: 'General',
    time: '12 minutes ago',
    title: 'Anyone interested in forming a hackathon team?',
    body: 'Looking for 2–3 people interested in building something impactful using AWS. Preferably someone into frontend or cloud development!',
    likes: 24,
    comments: ['I am interested!', 'Can we discuss this?'],
  },
  {
    id: 2,
    name: 'Priya Kumari',
    initials: 'PK',
    category: 'Help & Queries',
    time: '1 hour ago',
    title: 'Good places to study late on campus?',
    body: 'Looking for a quiet place with Wi-Fi and charging points where we can study during exam season. Any suggestions?',
    likes: 17,
    comments: ['Try the library reading room.'],
  },
  {
    id: 3,
    name: 'Rahul Verma',
    initials: 'RV',
    category: 'Buy & Sell',
    time: '3 hours ago',
    title: 'Selling my engineering drawing kit',
    body: 'Barely used drawing kit available at a reasonable price. Message me if interested!',
    likes: 9,
    comments: [],
  },
]

const categories = ['All', 'General', 'Help & Queries', 'Buy & Sell', 'Events']

export default function Interactions() {
  const [posts, setPosts] = useState(initialPosts)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('General')
  const [commentInputs, setCommentInputs] = useState({})
  const [liked, setLiked] = useState([])

  const addPost = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    setPosts([{
      id: Date.now(),
      name: 'Kushagra Mathur',
      initials: 'KM',
      category,
      time: 'Just now',
      title,
      body,
      likes: 0,
      comments: [],
    }, ...posts])

    setTitle('')
    setBody('')
    setShowForm(false)
  }

  const addComment = (id) => {
    const comment = commentInputs[id]?.trim()
    if (!comment) return

    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, comments: [...post.comments, comment] }
        : post
    ))
    setCommentInputs({ ...commentInputs, [id]: '' })
  }

  const toggleLike = (id) => {
    const alreadyLiked = liked.includes(id)
    setLiked(alreadyLiked ? liked.filter(x => x !== id) : [...liked, id])
    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, likes: post.likes + (alreadyLiked ? -1 : 1) }
        : post
    ))
  }

  const visiblePosts = posts.filter(post =>
    (filter === 'All' || post.category === filter) &&
    `${post.title} ${post.body}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Community interactions</h2>
          <p className="mt-1 text-sm text-slate-500">Share ideas, ask questions and connect with your community.</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">
          <Plus size={18}/> Create post
        </button>
      </div>

      {showForm && (
        <form onSubmit={addPost} className="space-y-4 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Create a community post</h3>
            <button type="button" onClick={() => setShowForm(false)}><X size={20}/></button>
          </div>
          <input value={title} onChange={e => setTitle(e.target.value)}
            placeholder="Give your post a title" required
            className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"/>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-200 p-3 text-sm">
            {categories.slice(1).map(c => <option key={c}>{c}</option>)}
          </select>
          <textarea value={body} onChange={e => setBody(e.target.value)}
            placeholder="What would you like to share?" required rows={4}
            className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500"/>
          <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">
            Publish post
          </button>
        </form>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <Search size={17} className="text-slate-400"/>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search discussions..." className="w-full text-sm outline-none"/>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 text-xs font-bold ${filter === c ? 'bg-indigo-600 text-white' : 'border border-slate-200 bg-white text-slate-500 hover:border-indigo-300'}`}>
            {c}
          </button>
        ))}
      </div>

      {visiblePosts.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
          No discussions found. Try another search or create a post!
        </div>
      )}

      {visiblePosts.map(post => (
        <article key={post.id} className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              {post.initials}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{post.name}</p>
              <p className="text-xs text-slate-400">{post.time}</p>
            </div>
            <span className="ml-auto rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">{post.category}</span>
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">{post.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{post.body}</p>

          <div className="mt-5 flex items-center gap-6 border-t border-slate-100 pt-4">
            <button onClick={() => toggleLike(post.id)}
              className={`flex items-center gap-2 text-sm font-semibold ${liked.includes(post.id) ? 'text-rose-600' : 'text-slate-400'}`}>
              <Heart size={17} fill={liked.includes(post.id) ? 'currentColor' : 'none'}/>
              {post.likes} likes
            </button>
            <span className="flex items-center gap-2 text-sm text-slate-400">
              <MessageCircle size={17}/> {post.comments.length} comments
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {post.comments.map((comment, i) => (
              <div key={i} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">{comment}</div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <input value={commentInputs[post.id] || ''}
              onChange={e => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && addComment(post.id)}
              placeholder="Write a comment..."
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"/>
            <button onClick={() => addComment(post.id)}
              className="rounded-xl bg-indigo-600 px-4 text-white hover:bg-indigo-700">
              <Send size={17}/>
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
