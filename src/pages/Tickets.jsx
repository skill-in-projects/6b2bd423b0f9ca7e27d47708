import { useEffect, useState } from 'react'

const API_URL = window.CONFIG?.API_URL ?? ''
const TOPICS = ['Billing', 'Technical problem', 'Account', 'Question', 'Feedback', 'Other']
const URGENCIES = ['Low', 'Medium', 'High']

async function readJson(response) {
  const data = await response.json().catch(() => ({}))
  return { ok: response.ok, status: response.status, data }
}

function isResting({ status, data }) {
  return status === 503 && data.code === 'database_resting'
}

export default function Tickets() {
  const [tickets, setTickets] = useState([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [resting, setResting] = useState(false)
  const [topicFilter, setTopicFilter] = useState('All')
  const [urgencyFilter, setUrgencyFilter] = useState('All')

  useEffect(() => {
    fetch(`${API_URL}/api/tickets`)
      .then(readJson)
      .then((result) => {
        if (isResting(result)) setResting(true)
        else if (result.ok) setTickets(result.data)
        else setMessage('Could not load the tickets.')
      })
      .catch(() => setMessage('Could not load the tickets.'))
  }, [])

  async function triage(event) {
    event.preventDefault()
    const messages = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    if (messages.length === 0) return

    setBusy(true)
    setMessage('')
    try {
      const result = await readJson(
        await fetch(`${API_URL}/api/tickets/triage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages }),
        }),
      )
      if (isResting(result)) setResting(true)
      else if (!result.ok) setMessage(result.data.error || 'Could not sort the tickets. Try again.')
      else if (result.data.status === 'unavailable') setMessage(result.data.message)
      else {
        setTickets([...result.data.tickets, ...tickets])
        setText('')
        setMessage(`Sorted and saved ${result.data.tickets.length} ticket(s).`)
      }
    } catch {
      setMessage('Could not reach the app. Try again.')
    } finally {
      setBusy(false)
    }
  }

  if (resting) {
    return (
      <main className="page resting">
        <h1>This app is resting and will be back soon.</h1>
      </main>
    )
  }

  const visible = tickets.filter(
    (ticket) =>
      (topicFilter === 'All' || ticket.topic === topicFilter) &&
      (urgencyFilter === 'All' || ticket.urgency === urgencyFilter),
  )

  return (
    <main className="page">
      <h1>Ticket triage</h1>
      <p className="muted">Paste customer messages, one per line. Each one gets a topic and an urgency, and is saved.</p>

      <form className="ticket-form" onSubmit={triage}>
        <textarea
          rows={5}
          placeholder={'My invoice is wrong\nThe app crashes when I log in'}
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Customer messages"
        />
        <button type="submit" className="button" disabled={busy}>
          {busy ? 'Sorting...' : 'Sort and save'}
        </button>
      </form>

      {message && <p className="status">{message}</p>}

      <div className="ticket-filters">
        <label>
          Topic{' '}
          <select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}>
            <option>All</option>
            {TOPICS.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
        <label>
          Urgency{' '}
          <select value={urgencyFilter} onChange={(event) => setUrgencyFilter(event.target.value)}>
            <option>All</option>
            {URGENCIES.map((urgency) => (
              <option key={urgency}>{urgency}</option>
            ))}
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <p>No tickets match. Sort some messages above.</p>
      ) : (
        <table className="ticket-table">
          <thead>
            <tr>
              <th>Message</th>
              <th>Topic</th>
              <th>Urgency</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.message}</td>
                <td>{ticket.topic}</td>
                <td className={`urgency-${ticket.urgency.toLowerCase()}`}>{ticket.urgency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}
