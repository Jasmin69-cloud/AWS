import React, { useEffect, useState } from 'react';
function App() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const base = process.env.REACT_APP_API_BASE || '';
    fetch(`${base}/api/hello`)
      .then(r => r.json())
      .then(j => setMsg(`${j.msg} (from ${j.host})`))
      .catch(e => setMsg('API request failed: ' + e.message));
  }, []);
  return (
    <div style={{textAlign:'center', marginTop:80}}>
      <h1>Full Stack App on AWS</h1>
      <p>{msg}</p>
    </div>
  );
}
export default App;
