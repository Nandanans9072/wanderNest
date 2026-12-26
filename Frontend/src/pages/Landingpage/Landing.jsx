import { Link , useNavigate} from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from 'react'
import {
FiMenu, FiX, FiStar, FiMapPin, FiClock, FiArrowRight, FiCompass,
} from 'react-icons/fi'
import {
FaPlaneDeparture, FaShieldAlt, FaTags, FaHeadset,
FaFacebookF, FaInstagram, FaTwitter, FaYoutube,
} from 'react-icons/fa'
import './Landing.css'
import axios from "axios";

/* ============================================================ DATA ============================================================ */

const NAV_LINKS = [
{ label: 'Home', href: '#home' },
{ label: 'Packages', href: '#packages' },
// { label: 'Highlights', href: '#destinations' },
{ label: 'About', href: '#about' },
{ label: 'Contact', href: '#contact' },
]

const DESTINATIONS = [
{ name: 'Alleppey',
tag: 'Backwater Capital',
desc: 'Drift through palm-lined canals on a candlelit houseboat for the night.',
img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
rating: 4.9,
price: 8999,
},
{ name: 'Munnar',
tag: 'Tea Hills',
desc: 'Misty mountains, rolling tea estates and cool hill-station mornings.',
img: 'https://images.unsplash.com/photo-1617653277618-c2c4dd5ac558?auto=format&fit=crop&w=900&q=80',
rating: 4.8,
price: 9499,
},
{ name: 'Kovalam',
tag: 'Beach Paradise',
desc: 'Crescent shores, a historic lighthouse and golden sunsets by the Arabian Sea.',
img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f3?auto=format&fit=crop&w=900&q=80',
rating: 4.6,
price: 7999,
},
{ name: 'Wayanad',
tag: 'Wild Greenery',
desc: 'Dense forests, waterfalls and spice plantations tucked into the Western Ghats.',
img: 'https://images.unsplash.com/photo-1626621341474-3f8b39a82dbd?auto=format&fit=crop&w=900&q=80',
rating: 4.7,
price: 8499,
},
{ name: 'Thekkady',
tag: 'Periyar Wildlife',
desc: 'Boat safaris on Periyar Lake with chances to spot elephants and bison.',
img: 'https://images.unsplash.com/photo-1566837497312-7be4ac2e0bc4?auto=format&fit=crop&w=900&q=80',
rating: 4.7,
price: 8999,
},
{ name: 'Fort Kochi',
tag: 'Heritage & Culture',
desc: 'Chinese fishing nets, colonial streets and a sunset by the harbour.',
img: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80',
rating: 4.6,
price: 6999,
},
]

const FEATURES = [
{ icon: <FaPlaneDeparture />, title: 'Easy Online Booking', desc: 'Reserve your entire Kerala trip in a few taps, no paperwork involved.' },
{ icon: <FaTags />, title: 'Best Price Guarantee', desc: 'We match any lower fare you find within 24 hours of booking.' },
{ icon: <FaShieldAlt />, title: 'Secure Payments', desc: 'Bank-grade encryption keeps every transaction fully protected.' },
{ icon: <FaHeadset />, title: '24/7 Customer Support', desc: 'Real humans are on call around the clock, wherever you roam in Kerala.' },
]

const STATS = [
{ value: 8000, suffix: '+', label: 'Happy Travelers' },
{ value: 50, suffix: '+', label: 'Kerala Packages' },
{ value: 12, suffix: '+', label: 'Kerala Destinations' },
{ value: 24, suffix: '/7', label: 'Customer Support' },
]

const TESTIMONIALS = [
{ name: 'Ananya Rao', location: 'Bengaluru', rating: 5,
review: 'WandrNest planned our Alleppey houseboat trip down to the last detail. Everything felt effortless from booking to boarding.',
img: 'https://i.pravatar.cc/120?img=47',
},
{ name: 'Rohan Mehta', location: 'Mumbai', rating: 5,
review: 'The Munnar and Thekkady combo exceeded every expectation. Our guide was wonderful and the price was honestly unbeatable.',
img: 'https://i.pravatar.cc/120?img=12',
},
{ name: 'Priya Nair', location: 'Kochi', rating: 4,
review: 'Booked the Kovalam beach retreat within minutes on the app. Support answered a midnight question about pickup timing in under five minutes.',
img: 'https://i.pravatar.cc/120?img=32',
},
]

const FOOTER_DESTINATIONS = ['Alleppey', 'Munnar', 'Kovalam', 'Wayanad', 'Thekkady', 'Fort Kochi']

/* ============================================================ HOOKS ============================================================ */

function useInView(threshold = 0.18) {
const ref = useRef(null)
const [visible, setVisible] = useState(false)
useEffect(() => {
const node = ref.current
if (!node) return
const observer = new IntersectionObserver(([entry]) => {
if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
}, { threshold })
observer.observe(node)
return () => observer.disconnect()
}, [threshold])
return [ref, visible]
}

function Reveal({ children, delay = 0, className = '' }) {
const [ref, visible] = useInView()
return (
<div ref={ref} className={`land-reveal ${visible ? 'land-reveal--visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
{children}
</div>
) }

function useCountUp(target, duration = 1800) {
const [ref, visible] = useInView(0.4)
const [count, setCount] = useState(0)
useEffect(() => {
if (!visible) return
let startTime = null; let frameId
const step = (timestamp) => {
if (!startTime) startTime = timestamp
const progress = Math.min((timestamp - startTime) / duration, 1)
const eased = 1 - Math.pow(1 - progress, 3)
setCount(Math.floor(eased * target))
if (progress < 1) frameId = requestAnimationFrame(step)
}
frameId = requestAnimationFrame(step)
return () => cancelAnimationFrame(frameId)
}, [visible, target, duration])
return [ref, count]
}

/* ============================================================ SMALL PIECES ============================================================ */

function Stars({ rating }) {
const full = Math.round(rating)
return (
<span className="land-stars" aria-label={`Rated ${rating} out of 5`}>
{Array.from({ length: 5 }).map((_, i) => (
<FiStar key={i} className={i < full ? 'land-star land-star--filled' : 'land-star'} />
))}
</span>
) }

function SectionTag({ children }) {
return <span className="land-section-tag">{children}</span>
}

function packageHasFlight(pkg) {
  if (typeof pkg.hasFlight === 'boolean') return pkg.hasFlight
  if (typeof pkg.flightIncluded === 'boolean') return pkg.flightIncluded
  if (pkg.flightDetails) return true
  const includesText = Array.isArray(pkg.includes) ? pkg.includes.join(' ') : (pkg.includes || '')
  return /flight/i.test(includesText)
}

function getPackageHotelCategory(pkg) {
  return pkg.hotelCategory || pkg.category || 'Standard'
}

function filterPackages(packages, filters) {
  return packages.filter((pkg) => {
    const duration = Number(pkg.duration) || 0
    const price = Number(pkg.price) || 0
    const hasFlight = packageHasFlight(pkg)
    const hotelCategory = getPackageHotelCategory(pkg)

    if (duration < filters.minDuration || duration > filters.maxDuration) return false
    if (price < filters.minBudget || price > filters.maxBudget) return false

    if (filters.flight === 'with' && !hasFlight) return false
    if (filters.flight === 'without' && hasFlight) return false

    if (filters.hotelCategories.length > 0 && !filters.hotelCategories.includes(hotelCategory)) {
      return false
    }

    return true
  })
}

function formatPackageDuration(duration) {
const numericDuration = Number(duration)
if (Number.isFinite(numericDuration) && numericDuration > 0) {
return `${numericDuration} Days`
}

return duration || 'Package'
}

function parsePackageIncludes(includes) {
if (Array.isArray(includes)) {
return includes.filter(Boolean)
}

if (typeof includes === 'string') {
return includes
	.split(',')
	.map((item) => item.trim())
	.filter(Boolean)
}

return []
}

function formatPackageDate(value) {
if (!value) return 'Recently updated'

const parsedDate = new Date(value)
if (Number.isNaN(parsedDate.getTime())) return 'Recently updated'

return parsedDate.toLocaleDateString('en-IN', {
month: 'short',
day: 'numeric',
year: 'numeric',
})
}

/* ============================================================ NAVBAR ============================================================ */

function Navbar() {
const [scrolled, setScrolled] = useState(false)
const [menuOpen, setMenuOpen] = useState(false)
useEffect(() => {
const onScroll = () => setScrolled(window.scrollY > 24)
window.addEventListener('scroll', onScroll)
return () => window.removeEventListener('scroll', onScroll)
}, [])
const closeMenu = useCallback(() => setMenuOpen(false), [])

return (
<header className={`land-navbar ${scrolled ? 'land-navbar--scrolled' : ''}`}>
<div className="land-navbar__inner">
	<a href="#home" className="land-navbar__logo" onClick={closeMenu}>
		<span className="land-navbar__logo-icon">◈</span>
		WandrNest
	</a>
	<nav className={`land-navbar__links ${menuOpen ? 'land-navbar__links--open' : ''}`}>
		{NAV_LINKS.map((link) => (
			<a key={link.label} href={link.href} onClick={closeMenu}>
				{link.label}
			</a>
		))}
		<div className="land-navbar__actions land-navbar__actions--mobile">
			<Link to="/login" className="btn btn--ghost" onClick={closeMenu}>
				Login
			</Link>
			<Link to="/signup" className="btn btn--primary" onClick={closeMenu}>
				Sign Up
			</Link>
		</div>
	</nav>
	<div className="land-navbar__actions land-navbar__actions--desktop">
		<Link to="/login" className="btn btn--glass btn--lg">
			Login
		</Link>
		<Link to="/signup" className="btn btn--primary">
			Sign Up
		</Link>
	</div>
	<button className="land-navbar__toggle" aria-label="Toggle navigation menu" onClick={() => setMenuOpen((o) => !o)}>
		{menuOpen ? <FiX /> : <FiMenu />}
	</button>
</div>
</header>
) }

/* ============================================================ HERO ============================================================ */

function Hero() {
return (
<section id="home" className="land-hero">
<div className="land-hero__bg" />
<div className="land-hero__overlay" />

{/* animated flight path */}
<svg className="land-hero__route" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
<path id="flightPath" className="land-hero__route-path" d="M 60 300 C 250 80, 420 340, 560 140 S 880 40, 940 70" fill="none" />
<circle cx="60" cy="300" r="6" className="land-hero__route-dot" />
<circle cx="560" cy="140" r="6" className="land-hero__route-dot" style={{ animationDelay: '0.6s' }} />
<circle cx="940" cy="70" r="6" className="land-hero__route-dot" style={{ animationDelay: '1.2s' }} />
<g className="land-hero__route-plane">
<polygon points="-9,-5 9,0 -9,5 -4,0" fill="#ffffff" />
<animateMotion dur="6s" repeatCount="indefinite" rotate="auto" path="M 60 300 C 250 80, 420 340, 560 140 S 880 40, 940 70" />
</g>
</svg>

<div className="land-hero__shape land-hero__shape--one" />
<div className="land-hero__shape land-hero__shape--two" />

<div className="land-hero__content">
<Reveal>
<span className="land-hero__eyebrow">Kerala Tour Packages</span>
</Reveal>
<Reveal delay={100}>
<h1 className="land-hero__title">Discover <span className="land-hero__title-accent">God's Own</span> Country</h1>
</Reveal>
<Reveal delay={200}>
<p className="land-hero__subtitle">
Backwaters, tea hills, beaches and wildlife — handpicked Kerala itineraries,
booked in minutes with WandrNest.
</p>
</Reveal>
<Reveal delay={300}>
<div className="land-hero__actions">
<Link to="/signup" className="btn btn--glass btn--lg">Get Started</Link>
<a href="#packages" className="btn btn--outline-light btn--lg">View Packages</a>
</div>
</Reveal>
</div>

{/* scroll hint */}
<div className="land-hero__scroll-hint" aria-hidden="true">
<span />
</div>
</section>
) }

/* ============================================================ DESTINATIONS ============================================================ */

function DestinationCard({ destination, index }) {
return (
<Reveal delay={index * 80} className="land-reveal--card">
<article className="land-dest-card">
<div className="land-dest-card__image-wrap">
<img src={destination.image} alt={destination.name} loading="lazy" />
<span className="land-dest-card__tag">{destination.tag}</span>
</div>
<div className="land-dest-card__body">
<div className="land-dest-card__top">
<h3>{destination.name}</h3>
<Stars rating={destination.rating} />
</div>
<p>{destination.desc}</p>
<div className="land-dest-card__footer">
<span className="land-dest-card__price">₹{destination.price.toLocaleString('en-IN')} <small>/person</small></span>
<button className="btn btn--outline btn--sm">View <FiArrowRight /></button>
</div>
</div>
</article>
</Reveal>
) }

function Destinations() {
return (
<section id="destinations" className="land-section land-destinations">
<div className="land-container">
<Reveal className="land-section-head">
<SectionTag>Kerala Highlights</SectionTag>
<h2>Six places, one unforgettable state</h2>
<p>From swaying backwaters to misty tea hills — discover Kerala one destination at a time.</p>
</Reveal>
<div className="land-grid land-grid--destinations">
{DESTINATIONS.map((d, i) => <DestinationCard destination={d} index={i} key={d.name} />)}
</div>
</div>
</section>
) }

/* ============================================================ WHY CHOOSE ============================================================ */

function FeatureCard({ feature, index }) {
return (
<Reveal delay={index * 80} className="land-reveal--card">
<div className="land-feature-card">
<div className="land-feature-card__icon">{feature.icon}</div>
<h3>{feature.title}</h3>
<p>{feature.desc}</p>
</div>
</Reveal>
) }

function WhyChoose() {
return (
<section id="about" className="land-section land-why-choose">
<div className="land-container">
<Reveal className="land-section-head">
<SectionTag>Why Choose WandrNest</SectionTag>
<h2>Kerala trip planning, simplified</h2>
<p>Everything you need for a worry-free journey through Kerala, in one nest.</p>
</Reveal>
<div className="land-grid land-grid--features">
{FEATURES.map((f, i) => <FeatureCard feature={f} index={i} key={f.title} />)}
</div>
</div>
</section>
) }

function PackageCard({ pkg, index, onSelect }) {
  const duration = Number(pkg.duration)
  const rating = Number(pkg.rating) || 0
  const price = Number(pkg.price)
  const includes = parsePackageIncludes(pkg.includes)

  return (
    <Reveal delay={index * 70} className="land-reveal--card">
      <article
        className="land-pkg-card"
        role="button"
        tabIndex={0}
        onClick={() => onSelect(pkg.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onSelect(pkg.id)
          }
        }}
      >
        <div className="land-pkg-card__image-wrap">
          <img src={pkg.image} alt={pkg.name} loading="lazy" />
          <div className="land-pkg-card__overlay-badge">{pkg.category || formatPackageDuration(duration)}</div>
        </div>
        <div className="land-pkg-card__body">
          <div className="land-pkg-card__meta">
            <span><FiClock /> {formatPackageDuration(pkg.duration)}</span>
            <Stars rating={rating} />
          </div>
          <h3>{pkg.name}</h3>
          <p className="land-pkg-card__description">
            {includes.length ? includes.slice(0, 3).join(' • ') : 'Tap to see options.'}
          </p>
          <div className="land-pkg-card__footer">
            <span className="land-pkg-card__price">₹{Number.isFinite(price) ? price.toLocaleString('en-IN') : pkg.price}</span>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={(event) => { event.stopPropagation(); onSelect(pkg.id) }}
            >
              View Details
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  )
}



function PackageQuickModal({ pkg, onClose }) {
  const navigate = useNavigate()
  const price = Number(pkg.price)
  const hasFlight = packageHasFlight(pkg)
  const flightDetails = pkg.flightDetails

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="land-quick-modal__backdrop" role="presentation" onClick={onClose}>
      <div
        className="land-quick-modal"
        role="dialog"
        aria-modal="true"
        aria-label={pkg.name}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="land-quick-modal__header">
          <h4>{pkg.name}</h4>
          <button type="button" onClick={onClose} aria-label="Close">
            <FiX />
          </button>
        </div>

        <div className="land-quick-modal__flight-badge">
          {hasFlight ? '✈ Flight Included' : 'Without Flight'}
        </div>

        {hasFlight && flightDetails && (
          <div className="land-quick-modal__flight-info">
            <span>{flightDetails.airline || 'Airline TBD'}</span>
            <span>{flightDetails.from || 'Origin'} → {flightDetails.to || 'Kochi'}</span>
            {flightDetails.departure && <span>Departs: {flightDetails.departure}</span>}
          </div>
        )}

        <p className="land-quick-modal__label">Please select an option</p>

        <button
          type="button"
          className="land-quick-modal__option"
          onClick={() => navigate('/login')}
        >
          <span className="land-quick-modal__option-left">
            <span className="land-quick-modal__option-title">
              {formatPackageDuration(pkg.duration)}
            </span>
            <span className="land-quick-modal__option-sub">Log in to view &amp; book</span>
          </span>
          <span className="land-quick-modal__option-right">
            <strong>₹{Number.isFinite(price) ? price.toLocaleString('en-IN') : pkg.price}</strong>
            <small>per person</small>
          </span>
          <FiArrowRight />
        </button>
      </div>
    </div>
  )
}
const DEFAULT_FILTERS = {
  minDuration: 1,
  maxDuration: 15,
  minBudget: 0,
  maxBudget: 100000,
  flight: 'all',
  hotelCategories: [],
}

function FilterSidebar({ filters, onChange, hotelCategoryOptions }) {
  const update = (patch) => onChange({ ...filters, ...patch })

  const toggleHotelCategory = (category) => {
    const exists = filters.hotelCategories.includes(category)
    const next = exists
      ? filters.hotelCategories.filter((c) => c !== category)
      : [...filters.hotelCategories, category]
    update({ hotelCategories: next })
  }

  return (
    <aside className="land-filters">
      <h4 className="land-filters__title">Filters</h4>

      <div className="land-filters__group">
        <span className="land-filters__label">Duration (Nights)</span>
        <div className="land-filters__range-row">
          <input
            type="number"
            min={1}
            max={filters.maxDuration}
            value={filters.minDuration}
            onChange={(e) => update({ minDuration: Number(e.target.value) || 0 })}
          />
          <span>to</span>
          <input
            type="number"
            min={filters.minDuration}
            value={filters.maxDuration}
            onChange={(e) => update({ maxDuration: Number(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="land-filters__group">
        <span className="land-filters__label">Budget (per person)</span>
        <div className="land-filters__range-row">
          <input
            type="number"
            min={0}
            value={filters.minBudget}
            onChange={(e) => update({ minBudget: Number(e.target.value) || 0 })}
          />
          <span>to</span>
          <input
            type="number"
            min={filters.minBudget}
            value={filters.maxBudget}
            onChange={(e) => update({ maxBudget: Number(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="land-filters__group">
        <span className="land-filters__label">Flights</span>
        <div className="land-filters__chip-row">
          {[
            { key: 'all', label: 'All' },
            { key: 'with', label: 'With Flight' },
            { key: 'without', label: 'Without Flight' },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`land-filters__chip ${filters.flight === opt.key ? 'land-filters__chip--active' : ''}`}
              onClick={() => update({ flight: opt.key })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="land-filters__group">
        <span className="land-filters__label">Hotel Category</span>
        <div className="land-filters__chip-row">
          {hotelCategoryOptions.map((category) => (
            <button
              key={category}
              type="button"
              className={`land-filters__chip ${filters.hotelCategories.includes(category) ? 'land-filters__chip--active' : ''}`}
              onClick={() => toggleHotelCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="land-filters__clear" onClick={() => onChange(DEFAULT_FILTERS)}>
        Clear All
      </button>
    </aside>
  )
}

function Packages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalPackageId, setModalPackageId] = useState(null)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  useEffect(() => {
    loadPackages()
  }, [])

  const loadPackages = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await axios.get('http://localhost:4000/packages')
      const nextPackages = Array.isArray(res.data?.packages) ? res.data.packages : []
      const sortedPackages = [...nextPackages].sort((left, right) => {
        const leftDate = new Date(left.created_at || left.createdAt || 0).getTime()
        const rightDate = new Date(right.created_at || right.createdAt || 0).getTime()
        return rightDate - leftDate
      })

      setPackages(sortedPackages.filter((pkg) => pkg.status !== false))
    } catch (err) {
      console.log(err)
      setError('Unable to load packages right now.')
    } finally {
      setLoading(false)
    }
  }

  const hotelCategoryOptions = Array.from(
    new Set(packages.map((pkg) => getPackageHotelCategory(pkg)))
  )

  const filteredPackages = filterPackages(packages, filters)
  const modalPackage = packages.find((pkg) => String(pkg.id) === String(modalPackageId)) || null

  return (
    <section id="packages" className="land-section land-packages">
      <div className="land-container">
        <Reveal className="land-section-head">
          <SectionTag>Kerala Tour Packages</SectionTag>
          <h2>Curated Kerala itineraries with live admin updates</h2>
          <p>Filter by duration, budget, flights, or hotel category — then log in to book.</p>
        </Reveal>

        {loading && <p className="land-packages__state">Loading packages...</p>}
        {error && <p className="land-packages__state land-packages__state--error">{error}</p>}

        <div className="land-packages__layout">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            hotelCategoryOptions={hotelCategoryOptions}
          />

          <div className="land-packages__results">
            <p className="land-packages__count">{filteredPackages.length} packages found</p>
            <div className="land-packages__carousel">
              {filteredPackages.map((p, i) => (
                <PackageCard pkg={p} index={i} onSelect={setModalPackageId} key={p.id ?? p.name} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {modalPackage && (
        <PackageQuickModal pkg={modalPackage} onClose={() => setModalPackageId(null)} />
      )}
    </section>
  )
}

/* ============================================================ STATS ============================================================ */

function StatItem({ stat }) {
const [ref, count] = useCountUp(stat.value)
return (
<div className="land-stat" ref={ref}>
<span className="land-stat__value">{count.toLocaleString('en-IN')}{stat.suffix}</span>
<span className="land-stat__label">{stat.label}</span>
</div>
) }

function Stats() {
return (
<section className="land-stats">
<div className="land-container">
<div className="land-grid land-grid--stats">
{STATS.map((s) => <StatItem stat={s} key={s.label} />)}
</div>
</div>
</section>
) }

/* ============================================================ TESTIMONIALS ============================================================ */

function TestimonialCard({ t, index }) {
return (
<Reveal delay={index * 90} className="land-reveal--card">
<div className="land-testimonial-card">
<Stars rating={t.rating} />
<p className="land-testimonial-card__review">&ldquo;{t.review}&rdquo;</p>
<div className="land-testimonial-card__person">
<img src={t.img} alt={t.name} loading="lazy" />
<div>
<h4>{t.name}</h4>
<span>{t.location}</span>
</div>
</div>
</div>
</Reveal>
) }

function Testimonials() {
return (
<section className="land-section land-testimonials">
<div className="land-container">
<Reveal className="land-section-head">
<SectionTag>Traveler Stories</SectionTag>
<h2>Loved by Kerala explorers everywhere</h2>
</Reveal>
<div className="land-grid land-grid--testimonials">
{TESTIMONIALS.map((t, i) => <TestimonialCard t={t} index={i} key={t.name} />)}
</div>
</div>
</section>
) }

/* ============================================================ CTA ============================================================ */

function CTA() {
return (
<section className="land-cta">
<div className="land-cta__bg" />
<div className="land-container land-cta__inner">
<Reveal>
<span className="land-cta__eyebrow">Limited-Time Deals</span>
<h2>Ready to Explore Kerala?</h2>
<p>Your dream Kerala vacation is one booking away. Let WandrNest take you there.</p>
<div className="land-cta__actions">
<a href="#packages" className="btn btn--light btn--lg">Book Your Trip</a>
<a href="#contact" className="btn btn--outline-light btn--lg">Contact Us</a>
</div>
</Reveal>
</div>
</section>
) }

/* ============================================================ FOOTER ============================================================ */

function Footer() {
return (
<footer id="contact" className="land-footer">
<div className="land-container land-footer__grid">
<div className="land-footer__brand">
<a href="#home" className="land-navbar__logo land-navbar__logo--footer">
<FiCompass className="land-navbar__logo-icon" />
Wandr<span>Nest</span>
</a>
<p>Helping you discover Kerala, one journey at a time.</p>
<div className="land-footer__socials">
<a href="#" aria-label="Facebook"><FaFacebookF /></a>
<a href="#" aria-label="Instagram"><FaInstagram /></a>
<a href="#" aria-label="Twitter"><FaTwitter /></a>
<a href="#" aria-label="YouTube"><FaYoutube /></a>
</div>
</div>
<div className="land-footer__col">
<h4>Quick Links</h4>
<ul>{NAV_LINKS.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
</div>
<div className="land-footer__col">
<h4>Kerala Destinations</h4>
<ul>{FOOTER_DESTINATIONS.map((name) => <li key={name}><a href="#destinations">{name}</a></li>)}</ul>
</div>
<div className="land-footer__col">
<h4>Contact</h4>
<ul className="land-footer__contact">
<li><FiMapPin /> Infopark, Kochi, Kerala, India</li>
<li>hello@wandrnest.com</li>
<li>+91 98765 43210</li>
</ul>
</div>
</div>
<div className="land-footer__bottom">
<p>&copy; {new Date().getFullYear()} WandrNest. All rights reserved.</p>
</div>
</footer>
) }

/* ============================================================ EXPORT ============================================================ */

export default function Landing() {
return (
<>
<Navbar />
<main>
<Hero />
<Destinations />
<WhyChoose />
<Packages />
<Stats />
<Testimonials />
<CTA />
</main>
<Footer />
</>
) }