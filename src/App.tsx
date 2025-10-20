import './index.css';

function App() {
  return (
    <div className="container">
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      <p style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
        Halloween Hack ‘n Solve by Amity Competitive Programming Club (ACPC)
      </p>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <button className="btn">Register on Luma</button>
      </div>

      <div style={{ backgroundColor: '#000000', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
        <h2 className="section-header">Event Details</h2>
        <p style={{ fontSize: '1.1rem', textAlign: 'center' }}>
          <strong>Date:</strong> 30th October 2025<br/>
          <strong>Time:</strong> Live Event (TBD)<br/>
          <strong>Team Size:</strong> Exactly 2 participants<br/>
          <strong>Registration:</strong> Free of cost
        </p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h2 className="section-header">Rounds</h2>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.1rem' }}>
          <li>Round 1: Spot the Curse</li>
          <li>Round 2: Spell Sequence</li>
          <li>Round 3: Ghost Path</li>
        </ul>
      </div>
    </div>
  );
}

export default App;