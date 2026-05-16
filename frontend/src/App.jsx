import DetectorForm from './components/DetectorForm.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Language Detector</h1>
        <p>Paste text below and detect its language with middleware-powered server analysis.</p>
      </header>
      <main>
        <DetectorForm />
      </main>
    </div>
  );
}
