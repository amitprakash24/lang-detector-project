import { useState } from 'react';

export default function DetectorForm() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setResult(null);

    const trimmed = text.trim();
    if (!trimmed) {
      setError('Please enter text to analyze.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'An error occurred while analyzing the text.');
      } else {
        setResult(data.languageData);
      }
    } catch (fetchError) {
      setError('Unable to reach the backend server. Please make sure it is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-panel">
      <form onSubmit={handleSubmit} className="detector-form">
        <label htmlFor="text">Text to analyze</label>
        <textarea
          id="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type or paste text here..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Detecting...' : 'Detect Language'}
        </button>
      </form>

      <div className="result-panel">
        {error && <div className="error-box">{error}</div>}
        {result && (
          <div className="language-output">
            <h2>Detection Result</h2>
            <p>
              <strong>Language code:</strong> {result.languageCode}
            </p>
          </div>
        )}
        <div className="help-text">
          <p>
            The backend middleware validates the request and uses the <strong>franc</strong> library
            to return an ISO 639-3 language code.
          </p>
        </div>
      </div>
    </section>
  );
}
