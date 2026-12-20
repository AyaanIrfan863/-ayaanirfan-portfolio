import Cta from '../components/Cta.jsx'
import { lead } from '../hooks.js'

export default function Split({ d }) {
  return (
    <header className="hero hs">
      <div className="w">
        <div>
          <span className="tag" data-rv>{d.role}</span>
          <h1 data-rv>{d.tagline}</h1>
          <p className="lead" data-rv>{lead(d)}</p>
          <Cta d={d} />
        </div>
        <div className="ph" data-rv>
          {d.photo ? <img src={d.photo} alt={d.name} /> : (d.name.trim()[0] || 'A')}
        </div>
      </div>
    </header>
  )
}
