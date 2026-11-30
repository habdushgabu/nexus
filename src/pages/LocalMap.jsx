
import { useEffect, useMemo, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { OpenLocationCode } from 'open-location-code'
import {
  MapPin,
  Search,
  Utensils,
  ShoppingBag,
  HeartPulse,
  BookOpen,
  Building2,
  Dumbbell,
} from 'lucide-react'

const olc = new OpenLocationCode()
const CAMPUS = [23.217, 77.408]

const RESOURCE_DATA = [
  {
    id: 1,
    name: 'IIIT Bhopal - New Teaching Block',
    category: 'Education',
    plusCode: '6C85+XC2',
    description: 'Main IIIT Bhopal academic and administrative building.',
  },
  {
    id: 2,
    name: 'IIIT Bhopal - MPSTEP Building',
    category: 'Education',
    plusCode: '6C44+MRX',
    description: 'Additional academic facility used by IIIT Bhopal.',
  },
  {
    id: 3,
    name: 'MANIT Central Library',
    category: 'Education',
    plusCode: '6C85+Q37',
    description: 'Central library facility on the MANIT campus.',
  },
  {
    id: 4,
    name: 'Learning Resource Centre',
    category: 'Education',
    plusCode: '6C85+HPJ',
    description: 'Academic learning and resource facility.',
  },
  {
    id: 5,
    name: 'Lecture Hall Complex',
    category: 'Education',
    plusCode: '6C74+RC6',
    description: 'Academic lecture and teaching facilities.',
  },
  {
    id: 6,
    name: 'MANIT Dispensary',
    category: 'Healthcare',
    plusCode: '6C75+839',
    description: 'Campus medical facility serving the institute community.',
  },
  {
    id: 7,
    name: 'Shopping Complex MANIT',
    category: 'Shopping',
    plusCode: '6C73+W6P',
    description: 'Campus shopping and convenience facilities.',
  },
  {
    id: 8,
    name: 'Neelam Food Centre',
    category: 'Food',
    plusCode: '6C73+X77',
    description: 'Food outlet in the MANIT shopping complex.',
  },
  {
    id: 9,
    name: 'Susangat - The Taste of MANIT',
    category: 'Food',
    plusCode: '6C66+WH',
    description: 'Food outlet on the MANIT campus.',
  },
  {
    id: 10,
    name: 'General Store MANIT',
    category: 'Shopping',
    plusCode: '6C72+JGW',
    description: 'Campus convenience store.',
  },
  {
    id: 11,
    name: 'MANIT Canteen',
    category: 'Food',
    plusCode: '6C84+4GG',
    description: 'Campus canteen facility.',
  },
  {
    id: 12,
    name: 'MANIT Sports Complex',
    category: 'Other',
    plusCode: '6C64+MGC',
    description: 'Indoor sports and fitness facility.',
  },
]

const categories = [
  'All',
  'Education',
  'Food',
  'Healthcare',
  'Shopping',
  'Other',
]

const categoryIcons = {
  Education: BookOpen,
  Food: Utensils,
  Healthcare: HeartPulse,
  Shopping: ShoppingBag,
  Other: Dumbbell,
}

function decodePlusCode(shortCode) {
  const fullCode = olc.recoverNearest(
    shortCode,
    CAMPUS[0],
    CAMPUS[1]
  )

  const area = olc.decode(fullCode)

  return [
    area.latitudeCenter,
    area.longitudeCenter,
  ]
}

const resources = RESOURCE_DATA.map(resource => ({
  ...resource,
  position: decodePlusCode(resource.plusCode),
}))

const markerIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width:32px;
      height:32px;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      background:#4f46e5;
      border:3px solid white;
      box-shadow:0 2px 8px #0004;
      display:flex;
      align-items:center;
      justify-content:center;
    ">
      <div style="
        width:9px;
        height:9px;
        border-radius:50%;
        background:white;
      "></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
})

function Recenter({ position }) {
  const map = useMap()

  useEffect(() => {
    if (position) {
      map.flyTo(position, 18, { duration: 1 })
    }
  }, [position, map])

  return null
}

export default function LocalMap() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const visiblePlaces = useMemo(() => {
    return resources.filter(place => {
      const matchesCategory =
        filter === 'All' || place.category === filter

      const matchesSearch =
        `${place.name} ${place.category} ${place.description} ${place.plusCode}`
          .toLowerCase()
          .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [filter, search])

  const focusPlace = place => {
    setSelected(place)
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Local community map
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Discover campus facilities and nearby community resources.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          OpenStreetMap
        </div>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
              filter === category
                ? 'border-black bg-black text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:bg-slate-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Map and resource directory */}
      <div className="grid gap-5 xl:grid-cols-[1fr_350px]">

        {/* Map - functionality and tiles unchanged */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="relative h-[520px] w-full">

            <MapContainer
              center={CAMPUS}
              zoom={16}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Recenter position={selected?.position} />

              {visiblePlaces.map(place => (
                <Marker
                  key={place.id}
                  position={place.position}
                  icon={markerIcon}
                  eventHandlers={{
                    click: () => focusPlace(place),
                  }}
                >
                  <Popup>
                    <strong>{place.name}</strong>
                    <br />
                    {place.category}
                    <br />
                    {place.description}
                    <br />
                    Plus Code: {place.plusCode}
                    <br />
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.plusCode + ', MANIT Bhopal')}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify on Google Maps
                    </a>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">
              {visiblePlaces.length} campus resources
            </p>
            <p className="text-[10px] text-slate-400">
              Map data © OpenStreetMap contributors
            </p>
          </div>
        </div>

        {/* Resource directory */}
        <div className="space-y-4">

          {/* Search */}
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <Search size={17} className="text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search campus resources..."
              className="w-full text-sm outline-none"
            />
          </div>

          {/* Nearby resources */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">

            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900">
                Nearby resources
              </h3>
              <MapPin size={17} className="text-slate-700" />
            </div>

            <div className="max-h-[430px] space-y-2 overflow-y-auto">

              {visiblePlaces.map(place => {
                const Icon = categoryIcons[place.category] || Building2
                const isSelected = selected?.id === place.id

                return (
                  <button
                    key={place.id}
                    onClick={() => focusPlace(place)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-slate-300 bg-slate-100'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">

                      <div className="rounded-xl bg-[#e7eef8] p-2.5 text-[#183153]">
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900">
                          {place.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {place.category}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-600">
                          Plus Code: {place.plusCode}
                        </p>
                      </div>

                    </div>
                  </button>
                )
              })}

            </div>

            {visiblePlaces.length === 0 && (
              <p className="py-5 text-center text-xs text-slate-400">
                No matching locations found.
              </p>
            )}
          </div>

          {/* Selected resource details */}
          {selected && (
            <div className="rounded-2xl border border-slate-200 bg-[#e7eef8] p-4">

              <p className="text-xs font-bold uppercase tracking-wider text-[#183153]">
                Selected resource
              </p>

              <h4 className="mt-2 font-extrabold text-slate-900">
                {selected.name}
              </h4>

              <p className="mt-2 text-xs leading-5 text-slate-700">
                {selected.description}
              </p>

              <p className="mt-2 text-xs text-slate-600">
                Plus Code: {selected.plusCode}
              </p>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.plusCode + ', MANIT Bhopal')}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs font-bold text-[#183153] underline"
              >
                Open location in Google Maps
              </a>

            </div>
          )}

        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        Locations are based on campus directory references and Plus Codes.
        Verify individual building positions before relying on them for navigation.
      </p>

    </div>
  )
}
