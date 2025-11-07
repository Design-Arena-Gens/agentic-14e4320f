export default function HomePage() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 16,
      textAlign: "center"
    }}>
      <h1>Agentic App</h1>
      <p>Next.js on Vercel ? it works!</p>
      <a href="/api/health">Health check</a>
    </main>
  );
}
