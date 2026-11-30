
import { useEffect, useMemo, useState } from 'react'
import {
  MessageCircle,
  Heart,
  Plus,
  Search,
  Send,
  X,
  Users,
  Hash,
  MessagesSquare,
  ArrowLeft,
  MoreVertical,
  UserPlus,
  Bell,
  ChevronRight,
} from 'lucide-react'

const CURRENT_USER = {
  name: 'Kushagra Mathur',
  initials: 'KM',
}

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

const categories = [
  'All',
  'General',
  'Help & Queries',
  'Buy & Sell',
  'Events',
]

const initialChannels = [
  {
    id: 'general',
    name: 'General',
    description: 'Everyday conversations in the community.',
    members: 248,
    icon: 'hash',
  },
  {
    id: 'academics',
    name: 'Academics',
    description: 'Subjects, notes, exams and study discussions.',
    members: 126,
    icon: 'book',
  },
  {
    id: 'help',
    name: 'Help & Queries',
    description: 'Ask questions and help fellow students.',
    members: 94,
    icon: 'help',
  },
  {
    id: 'marketplace',
    name: 'Buy & Sell',
    description: 'Buy, sell or exchange useful items.',
    members: 67,
    icon: 'shopping',
  },
  {
    id: 'events',
    name: 'Events',
    description: 'Campus events, activities and announcements.',
    members: 112,
    icon: 'calendar',
  },
  {
    id: 'hackathons',
    name: 'Hackathon Teams',
    description: 'Find teammates and build projects together.',
    members: 53,
    icon: 'users',
  },
]

const members = [
  { id: 'aarav', name: 'Aarav Sharma', initials: 'AS', status: 'Hackathon enthusiast' },
  { id: 'priya', name: 'Priya Kumari', initials: 'PK', status: 'CSE student' },
  { id: 'rahul', name: 'Rahul Verma', initials: 'RV', status: 'Interested in robotics' },
  { id: 'ananya', name: 'Ananya Singh', initials: 'AN', status: 'Design and development' },
  { id: 'rohan', name: 'Rohan Gupta', initials: 'RG', status: 'Cloud computing' },
]

const initialMessages = {
  general: [
    { id: 1, sender: 'aarav', name: 'Aarav Sharma', initials: 'AS', text: 'Hey everyone! How is the hackathon preparation going?', time: '10:30 AM' },
    { id: 2, sender: 'priya', name: 'Priya Kumari', initials: 'PK', text: 'We are currently discussing project ideas.', time: '10:34 AM' },
    { id: 3, sender: 'me', name: CURRENT_USER.name, initials: 'KM', text: 'That sounds interesting!', time: '10:36 AM' },
  ],
  academics: [
    { id: 1, sender: 'priya', name: 'Priya Kumari', initials: 'PK', text: 'Does anyone have the notes for DBMS?', time: '9:45 AM' },
    { id: 2, sender: 'rahul', name: 'Rahul Verma', initials: 'RV', text: 'I can share my notes later today.', time: '9:48 AM' },
  ],
  help: [
    { id: 1, sender: 'aarav', name: 'Aarav Sharma', initials: 'AS', text: 'Can someone explain the upcoming submission requirements?', time: '11:00 AM' },
  ],
  marketplace: [
    { id: 1, sender: 'rahul', name: 'Rahul Verma', initials: 'RV', text: 'Is anyone interested in exchanging textbooks?', time: 'Yesterday' },
  ],
  events: [
    { id: 1, sender: 'ananya', name: 'Ananya Singh', initials: 'AN', text: 'Any updates about the next campus event?', time: 'Yesterday' },
  ],
  hackathons: [
    { id: 1, sender: 'aarav', name: 'Aarav Sharma', initials: 'AS', text: 'We need one more frontend developer for our team!', time: '12:15 PM' },
    { id: 2, sender: 'me', name: CURRENT_USER.name, initials: 'KM', text: 'I might be interested. What are you building?', time: '12:20 PM' },
  ],
}

const initialPrivateMessages = {
  aarav: [
    { id: 1, sender: 'aarav', name: 'Aarav Sharma', initials: 'AS', text: 'Hey! Are you interested in joining our hackathon team?', time: '10:20 AM' },
    { id: 2, sender: 'me', name: CURRENT_USER.name, initials: 'KM', text: 'Yes! Tell me more about your idea.', time: '10:25 AM' },
    { id: 3, sender: 'aarav', name: 'Aarav Sharma', initials: 'AS', text: 'We are thinking about building a community platform.', time: '10:27 AM' },
  ],
  priya: [
    { id: 1, sender: 'priya', name: 'Priya Kumari', initials: 'PK', text: 'Hi! Could you share the project resources?', time: 'Yesterday' },
  ],
  rahul: [],
  ananya: [],
  rohan: [],
}

const loadSaved = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function IconAvatar({ initials, size = 'normal' }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full bg-[#e7eef8] font-bold text-[#183153] ${
      size === 'large' ? 'h-12 w-12 text-sm' : 'h-10 w-10 text-xs'
    }`}>
      {initials}
    </div>
  )
}

function formatTime() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Interactions() {
  const [activeSection, setActiveSection] = useState('feed')

  const [posts, setPosts] = useState(() =>
    loadSaved('nexus-posts', initialPosts)
  )

  const [liked, setLiked] = useState(() =>
    loadSaved('nexus-liked-posts', [])
  )

  const [channelMessages, setChannelMessages] = useState(() =>
    loadSaved('nexus-channel-messages', initialMessages)
  )

  const [privateMessages, setPrivateMessages] = useState(() =>
    loadSaved('nexus-private-messages', initialPrivateMessages)
  )

  const [selectedChannel, setSelectedChannel] = useState('general')
  const [selectedMember, setSelectedMember] = useState('aarav')

  const [feedFilter, setFeedFilter] = useState('All')
  const [feedSearch, setFeedSearch] = useState('')
  const [chatSearch, setChatSearch] = useState('')

  const [messageInput, setMessageInput] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [showMobileChat, setShowMobileChat] = useState(false)

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('General')
  const [commentInputs, setCommentInputs] = useState({})

  useEffect(() => {
    localStorage.setItem('nexus-posts', JSON.stringify(posts))
  }, [posts])

  useEffect(() => {
    localStorage.setItem('nexus-liked-posts', JSON.stringify(liked))
  }, [liked])

  useEffect(() => {
    localStorage.setItem('nexus-channel-messages', JSON.stringify(channelMessages))
  }, [channelMessages])

  useEffect(() => {
    localStorage.setItem('nexus-private-messages', JSON.stringify(privateMessages))
  }, [privateMessages])

  const addPost = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    setPosts(previous => [{
      id: Date.now(),
      name: CURRENT_USER.name,
      initials: CURRENT_USER.initials,
      category,
      time: 'Just now',
      title: title.trim(),
      body: body.trim(),
      likes: 0,
      comments: [],
    }, ...previous])

    setTitle('')
    setBody('')
    setShowForm(false)
  }

  const addComment = (id) => {
    const comment = commentInputs[id]?.trim()
    if (!comment) return

    setPosts(previous => previous.map(post =>
      post.id === id
        ? { ...post, comments: [...post.comments, comment] }
        : post
    ))

    setCommentInputs(previous => ({ ...previous, [id]: '' }))
  }

  const toggleLike = (id) => {
    const alreadyLiked = liked.includes(id)

    setLiked(previous =>
      alreadyLiked
        ? previous.filter(x => x !== id)
        : [...previous, id]
    )

    setPosts(previous => previous.map(post =>
      post.id === id
        ? { ...post, likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)) }
        : post
    ))
  }

  const sendMessage = (e) => {
    e.preventDefault()
    const text = messageInput.trim()
    if (!text) return

    const message = {
      id: Date.now(),
      sender: 'me',
      name: CURRENT_USER.name,
      initials: CURRENT_USER.initials,
      text,
      time: formatTime(),
    }

    if (activeSection === 'channels') {
      setChannelMessages(previous => ({
        ...previous,
        [selectedChannel]: [
          ...(previous[selectedChannel] || []),
          message,
        ],
      }))
    } else {
      setPrivateMessages(previous => ({
        ...previous,
        [selectedMember]: [
          ...(previous[selectedMember] || []),
          message,
        ],
      }))
    }

    setMessageInput('')
  }

  const visiblePosts = useMemo(() => posts.filter(post =>
    (feedFilter === 'All' || post.category === feedFilter) &&
    `${post.title} ${post.body} ${post.name}`.toLowerCase().includes(feedSearch.toLowerCase())
  ), [posts, feedFilter, feedSearch])

  const filteredChannels = initialChannels.filter(channel =>
    channel.name.toLowerCase().includes(chatSearch.toLowerCase())
  )

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(chatSearch.toLowerCase())
  )

  const currentChannel = initialChannels.find(c => c.id === selectedChannel)
  const currentMember = members.find(m => m.id === selectedMember)

  const activeMessages = activeSection === 'channels'
    ? channelMessages[selectedChannel] || []
    : privateMessages[selectedMember] || []

  const lastMessage = (messages) => messages?.[messages.length - 1]?.text || 'Start a conversation'

  const openChannel = (id) => {
    setSelectedChannel(id)
    setShowMobileChat(true)
  }

  const openMember = (id) => {
    setSelectedMember(id)
    setShowMobileChat(true)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Community interactions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Share ideas, join conversations and connect with your community.
          </p>
        </div>

        {activeSection === 'feed' && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <Plus size={18} /> Create post
          </button>
        )}
      </div>

      {/* Main navigation */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2">
        {[
          { id: 'feed', label: 'Community Feed', icon: MessageCircle },
          { id: 'channels', label: 'Group Channels', icon: Hash },
          { id: 'private', label: 'Private Chats', icon: MessagesSquare },
        ].map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id)
                setShowMobileChat(false)
                setChatSearch('')
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                activeSection === item.id
                  ? 'bg-black text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon size={17} />
              {item.label}
            </button>
          )
        })}
      </div>

      {/* COMMUNITY FEED */}
      {activeSection === 'feed' && (
        <div className="space-y-5">

          {showForm && (
            <form
              onSubmit={addPost}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Create a community post</h3>
                <button type="button" onClick={() => setShowForm(false)}>
                  <X size={20} />
                </button>
              </div>

              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Give your post a title"
                required
                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-slate-500"
              />

              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
              >
                {categories.slice(1).map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>

              <textarea
                value={body}
                onChange={e => setBody(e.target.value)}
                placeholder="What would you like to share?"
                required
                rows={4}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-slate-500"
              />

              <button className="rounded-xl bg-black px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">
                Publish post
              </button>
            </form>
          )}

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <Search size={17} className="text-slate-400" />
            <input
              value={feedSearch}
              onChange={e => setFeedSearch(e.target.value)}
              placeholder="Search discussions..."
              className="w-full text-sm outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFeedFilter(c)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  feedFilter === c
                    ? 'border-black bg-black text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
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
                <IconAvatar initials={post.initials} />
                <div>
                  <p className="text-sm font-bold text-slate-800">{post.name}</p>
                  <p className="text-xs text-slate-400">{post.time}</p>
                </div>
                <span className="ml-auto rounded-full bg-[#e7eef8] px-3 py-1 text-xs font-bold text-[#183153]">
                  {post.category}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">{post.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{post.body}</p>

              <div className="mt-5 flex items-center gap-6 border-t border-slate-100 pt-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 text-sm font-semibold ${
                    liked.includes(post.id) ? 'text-rose-600' : 'text-slate-500'
                  }`}
                >
                  <Heart size={17} fill={liked.includes(post.id) ? 'currentColor' : 'none'} />
                  {post.likes} likes
                </button>

                <span className="flex items-center gap-2 text-sm text-slate-400">
                  <MessageCircle size={17} /> {post.comments.length} comments
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {post.comments.map((comment, i) => (
                  <div key={i} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
                    {comment}
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  value={commentInputs[post.id] || ''}
                  onChange={e => setCommentInputs(previous => ({
                    ...previous,
                    [post.id]: e.target.value,
                  }))}
                  onKeyDown={e => e.key === 'Enter' && addComment(post.id)}
                  placeholder="Write a comment..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-slate-500"
                />
                <button
                  onClick={() => addComment(post.id)}
                  className="rounded-xl bg-black px-4 text-white hover:bg-slate-800"
                >
                  <Send size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* GROUP CHANNELS AND PRIVATE CHATS */}
      {(activeSection === 'channels' || activeSection === 'private') && (
        <div className="grid min-h-[620px] overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[290px_1fr]">

          {/* Sidebar */}
          <div className={`border-r border-slate-200 ${
            showMobileChat ? 'hidden md:block' : 'block'
          }`}>

            <div className="border-b border-slate-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900">
                    {activeSection === 'channels' ? 'Community channels' : 'Private messages'}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {activeSection === 'channels'
                      ? `${initialChannels.length} group channels`
                      : `${members.length} community members`}
                  </p>
                </div>
                <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Conversations">
                  {activeSection === 'channels' ? <Users size={18} /> : <UserPlus size={18} />}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
                <Search size={16} className="text-slate-400" />
                <input
                  value={chatSearch}
                  onChange={e => setChatSearch(e.target.value)}
                  placeholder={activeSection === 'channels' ? 'Find a channel...' : 'Find a member...'}
                  className="w-full text-xs outline-none"
                />
              </div>
            </div>

            <div className="max-h-[520px] space-y-1 overflow-y-auto p-2">

              {activeSection === 'channels' && filteredChannels.map(channel => {
                const selected = selectedChannel === channel.id
                const messages = channelMessages[channel.id] || []

                return (
                  <button
                    key={channel.id}
                    onClick={() => openChannel(channel.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      selected ? 'bg-[#e7eef8]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      selected ? 'bg-white text-[#183153]' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Hash size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800">{channel.name}</p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {lastMessage(messages)}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-slate-400" />
                  </button>
                )
              })}

              {activeSection === 'private' && filteredMembers.map(member => {
                const selected = selectedMember === member.id
                const messages = privateMessages[member.id] || []

                return (
                  <button
                    key={member.id}
                    onClick={() => openMember(member.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      selected ? 'bg-[#e7eef8]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <IconAvatar initials={member.initials} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800">{member.name}</p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {lastMessage(messages)}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-slate-400" />
                  </button>
                )
              })}

              {activeSection === 'channels' && filteredChannels.length === 0 && (
                <p className="p-4 text-center text-xs text-slate-400">No channels found.</p>
              )}

              {activeSection === 'private' && filteredMembers.length === 0 && (
                <p className="p-4 text-center text-xs text-slate-400">No members found.</p>
              )}
            </div>
          </div>

          {/* Conversation panel */}
          <div className={`flex min-w-0 flex-col ${
            showMobileChat ? 'flex' : 'hidden md:flex'
          }`}>

            {/* Conversation header */}
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4">
              <button
                onClick={() => setShowMobileChat(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
              >
                <ArrowLeft size={19} />
              </button>

              {activeSection === 'channels' ? (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7eef8] text-[#183153]">
                    <Hash size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900">{currentChannel?.name}</h3>
                    <p className="text-xs text-slate-400">
                      {currentChannel?.members} members · Group channel
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <IconAvatar initials={currentMember?.initials || '??'} size="large" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900">{currentMember?.name}</h3>
                    <p className="text-xs text-slate-400">{currentMember?.status}</p>
                  </div>
                </>
              )}

              <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Conversation options">
                <MoreVertical size={19} />
              </button>
            </div>

            {/* Conversation messages */}
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-slate-50/60 p-4 md:p-6">

              <div className="mx-auto rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 shadow-sm">
                {activeSection === 'channels'
                  ? `Welcome to #${currentChannel?.name}`
                  : 'Private conversation'}
              </div>

              {activeSection === 'channels' && (
                <p className="mx-auto max-w-md text-center text-xs text-slate-400">
                  {currentChannel?.description}
                </p>
              )}

              {activeMessages.map(message => {
                const ownMessage = message.sender === 'me'

                return (
                  <div
                    key={message.id}
                    className={`flex items-end gap-2 ${ownMessage ? 'justify-end' : 'justify-start'}`}
                  >
                    {!ownMessage && (
                      <IconAvatar initials={message.initials || '??'} />
                    )}

                    <div className={`max-w-[82%] space-y-1 ${
                      ownMessage ? 'items-end' : 'items-start'
                    }`}>
                      {!ownMessage && (
                        <p className="px-1 text-[11px] font-bold text-slate-500">
                          {message.name}
                        </p>
                      )}

                      <div className={`rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                        ownMessage
                          ? 'rounded-br-sm bg-black text-white'
                          : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800'
                      }`}>
                        {message.text}
                      </div>

                      <p className={`px-1 text-[10px] text-slate-400 ${
                        ownMessage ? 'text-right' : 'text-left'
                      }`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                )
              })}

              {activeMessages.length === 0 && (
                <div className="m-auto text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e7eef8] text-[#183153]">
                    <MessageCircle size={25} />
                  </div>
                  <p className="mt-4 font-bold text-slate-800">Start a conversation</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Send the first message to get things going.
                  </p>
                </div>
              )}
            </div>

            {/* Message composer */}
            <form
              onSubmit={sendMessage}
              className="flex items-center gap-3 border-t border-slate-100 bg-white p-4"
            >
              <input
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                placeholder={
                  activeSection === 'channels'
                    ? `Message #${currentChannel?.name || 'channel'}...`
                    : `Message ${currentMember?.name || 'member'}...`
                }
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />

              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Send size={18} />
              </button>
            </form>

          </div>
        </div>
      )}

      {/* Demo notice */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Bell size={18} className="mt-0.5 shrink-0 text-slate-500" />
        <p className="text-xs leading-5 text-slate-500">
          Nexus communication preview: posts and conversations are saved locally in this browser.
          Real-time communication between different community members will require a connected backend.
        </p>
      </div>
    </div>
  )
}
