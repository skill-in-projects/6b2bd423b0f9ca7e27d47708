import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Capture ideas before they slip away.</h1>
        <p>
          Idea Board is a simple place to write down what you want to build, track what is done, and
          keep your next steps in one list.
        </p>
        <Link to="/ideas" className="button">
          Open my ideas
        </Link>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Quick capture</h3>
          <p>Type an idea and add it to the list in a second.</p>
        </div>
        <div className="card">
          <h3>Track progress</h3>
          <p>Tick off ideas as you finish them.</p>
        </div>
        <div className="card">
          <h3>One clear list</h3>
          <p>See everything you are working on at a glance.</p>
        </div>
      </section>
    </main>
  )
}
