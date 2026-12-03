// 9.3 Part A – Rewrite JSX without JSX (React.createElement only).
// This file is plain .js on purpose: it would work even with JSX disabled.
import React from "react";

const h = React.createElement;

// A1 – Simple heading
// const element = <h1>Hello, React!</h1>;
export const a1 = h("h1", null, "Hello, React!");

// A2 – Wrapper with two children
export const a2 = h(
  "div",
  { className: "card" },
  h("h2", null, "Profile"),
  h("p", null, "Welcome to your profile page.")
);

// A3 – Variables inside JSX
const name = "Nurlan";
const age = 42;
export const a3 = h("p", null, name, " is ", age, " years old.");

// A4 – Component return value
export function Greeting({ name }) {
  return h("div", { className: "greeting" }, h("h1", null, "Hello, ", name, "!"));
}

// A5 – List rendering (keeps the .map logic)
const items = ["JSX", "Components", "Hooks"];
export function TopicList() {
  return h(
    "ul",
    null,
    items.map((topic, index) => h("li", { key: index }, topic))
  );
}

// A6 – Nested components
export function Button({ label }) {
  return h("button", { className: "btn" }, label);
}
export function App() {
  return h(
    "div",
    { className: "app" },
    h("h1", null, "My App"),
    h(Button, { label: "Click me" }) // a component is passed as the type, not a string
  );
}

// A7 – Inline styles
export const a7 = h(
  "div",
  { style: { padding: "10px", borderRadius: "8px" } },
  "Inline styled box"
);

// A8 – Fragment
export function Info() {
  return h(
    React.Fragment,
    null,
    h("h2", null, "Title"),
    h("p", null, "Description text here.")
  );
}
