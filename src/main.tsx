import MiniReact from "../miniReact";
import Counter from "./components/Counter";

function App() {
  return (
    <div>
      <h1>Hello MiniReact</h1>
      <p>Running with Bun + JSX</p>
      <Counter />
    </div>
  )
}

const root = document.getElementById("root")!

MiniReact.render(<App />, root);