import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>A simple check before you send money</h1>
      <p>Short, plain steps for checking a photo someone sent you.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>If money is involved, talk to someone you trust first.</small></p>
    </main>
  );
}
