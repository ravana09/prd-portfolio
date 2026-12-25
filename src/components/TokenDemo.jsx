import { useState } from 'react';

/** Small demo of refresh token rotation: every token works once. */
export default function TokenDemo() {
  const [current, setCurrent] = useState(1);
  const [message, setMessage] = useState('You are logged in with one valid token.');
  const [refused, setRefused] = useState(0);
  const tokens = Array.from({ length: Math.min(current, 3) }, (_, i) => current - i);

  const refresh = () => {
    setMessage(`Refresh token ${current} was used once and retired. Refresh token ${current + 1} replaces it.`);
    setCurrent(current + 1);
  };
  const reuse = () => {
    if (current === 1) return setMessage('There is no old token yet. Refresh the session first.');
    setRefused(refused + 1);
    return setMessage(`Rejected. Refresh token ${current - 1} was already used, so the server refuses it.`);
  };

  return (
    <div className={`demo ${refused ? 'refused' : ''}`} key={refused}>
      <ul>
        {tokens.map((token) => (
          <li key={token} className={token === current ? 'valid' : undefined}>
            <span>Refresh token {token}</span>
            <span>{token === current ? 'Valid' : 'Retired'}</span>
          </li>
        ))}
      </ul>
      <p aria-live="polite">{message}</p>
      <div className="row">
        <button className="button" type="button" onClick={refresh}>
          Refresh session
        </button>
        <button className="link" type="button" onClick={reuse}>
          Reuse an old token
        </button>
      </div>
    </div>
  );
}
