import { useState } from "react";

function Home() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Hello {name || "stranger"}!</h2>

      <input
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button onClick={() => setCount(count + 1)}>
        Clicked {count} times
      </button>
    </div>
  );
}

export default Home;
