import { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [testData, setTestData] = useState(null);
  const testId = 1; // ← 表示したいIDをここで指定（例：1）

  useEffect(() => {
    fetch(`http://localhost:3001/tests/${testId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => setTestData(data))
      .catch((err) => console.error(err));
  }, [testId]);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Railsから取得したデータ：</p>
        {testData ? (
          <div style={{ textAlign: 'left' }}>
            <pre>{JSON.stringify(testData, null, 2)}</pre>
          </div>
        ) : (
          <p>Loading...</p>
        )}
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
