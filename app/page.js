'use client'; // rend le composant côté client pour utiliser process.env

export default function Home() {
  const secret = process.env.NEXT_PUBLIC_MY_SECRET;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Env test:</h1>
      <p>{secret}</p>
      <p>Edge API: <a href="/api/edge">/api/edge</a></p>
      <p>Serverless API: <a href="/api/hello">/api/hello</a></p>
    </div>
  );
}
