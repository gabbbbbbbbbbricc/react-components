// 9.4 Part B – Fix the JSX errors. Each comment says what was wrong.

// B1 – class → className; onclick="string" → onClick={function}
export function Header() {
  return (
    <div className="header">
      <h1 onClick={() => alert("Hello")}>Welcome</h1>
    </div>
  );
}

// B2 – two root elements → wrap in a Fragment
export function BadComponent() {
  return (
    <>
      <h1>Title</h1>
      <p>Subtitle</p>
    </>
  );
}

// B3 – <img> must be self-closed in JSX (+ alt for accessibility)
export function ImageCard() {
  return (
    <div className="card">
      <img src="/react.svg" alt="Logo of our app" width="48" />
      <p>Logo of our app</p>
    </div>
  );
}

// B4 – `if` is a statement and cannot go inside {} → use a ternary
export function Status({ isOnline }) {
  return <div>{isOnline ? <p>User is online</p> : <p>User is offline</p>}</div>;
}

// B5 – component names must start with a capital letter;
// <usercard> would be treated as an unknown HTML tag → use a real element
export function UserCard(props) {
  return (
    <div className="user-card">
      <h3>{props.name}</h3>
    </div>
  );
}

// B6 – for → htmlFor, class → className
export function LoginForm() {
  return (
    <form>
      <label htmlFor="b6-email" className="label">
        Email
      </label>
      <input id="b6-email" type="email" />
    </form>
  );
}

// B7 – each list item needs a stable, unique key
export function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

// B8 – style takes an object with camelCase properties, not a CSS string
export function Box() {
  return (
    <div style={{ backgroundColor: "red", color: "white", padding: "10px" }}>
      Warning
    </div>
  );
}

// B9 – pass the function itself, not a string (and do not call it: handleClick())
export function Counter() {
  function handleClick() {
    console.log("Clicked!");
  }
  return <button onClick={handleClick}>Click me</button>;
}

// B10 – dangerouslySetInnerHTML expects an object { __html: string }
export function HtmlBlock({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
