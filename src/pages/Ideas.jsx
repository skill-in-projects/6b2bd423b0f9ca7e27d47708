import { useState } from 'react'

const STARTING_IDEAS = [
  { id: 1, text: 'Weekly reading goal', done: true },
  { id: 2, text: 'Plan a small side project', done: false },
  { id: 3, text: 'Learn a new keyboard shortcut each day', done: false },
]

export default function Ideas() {
  const [ideas, setIdeas] = useState(STARTING_IDEAS)
  const [text, setText] = useState('')

  function addIdea(event) {
    event.preventDefault()
    const clean = text.trim()
    if (!clean) return
    setIdeas([{ id: Date.now(), text: clean, done: false }, ...ideas])
    setText('')
  }

  function toggleIdea(id) {
    setIdeas(ideas.map((idea) => (idea.id === id ? { ...idea, done: !idea.done } : idea)))
  }

  function removeIdea(id) {
    setIdeas(ideas.filter((idea) => idea.id !== id))
  }

  return (
    <main className="page">
      <h1>My ideas</h1>
      <span className="notice">Not saved yet: upgrade to keep your changes</span>

      <form className="idea-form" onSubmit={addIdea}>
        <input
          type="text"
          placeholder="Write a new idea..."
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="New idea"
        />
        <button type="submit" className="button">
          Add idea
        </button>
      </form>

      {ideas.length === 0 ? (
        <p>No ideas yet. Add your first one above.</p>
      ) : (
        <ul className="idea-list">
          {ideas.map((idea) => (
            <li key={idea.id} className={idea.done ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={idea.done} onChange={() => toggleIdea(idea.id)} />{' '}
                <span>{idea.text}</span>
              </label>
              <button type="button" onClick={() => removeIdea(idea.id)} aria-label={`Remove ${idea.text}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
