// 9.5 Part C – JSX practice (exercises 1–25)
import React, { useState } from "react";

// ---------- Easy ----------

// Exercise 1 – Simple heading JSX
export const titleElement = <h1>Welcome to Engineering College</h1>;

// Exercise 2 – Embedded expression
const firstName = "Nurlan";
const lastName = "Shaidullaev";
export const helloElement = (
  <p>
    Hello, {firstName} {lastName}!
  </p>
);

// Exercise 3 – Fix attribute names
export function Header() {
  return (
    <div className="header">
      <h1 onClick={() => alert("Hi")}>Click me</h1>
    </div>
  );
}

// Exercise 4 – Single root element
export function Greeting() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to the course</p>
    </>
  );
}

// Exercise 5 – Self-closing tags
export function Avatar() {
  return (
    <div>
      <img src="/react.svg" alt="Student avatar" width="40" />
      <br />
      <span>Student</span>
    </div>
  );
}

// Exercise 13 – Event handler syntax
export function Clicker() {
  function handleClick() {
    console.log("Clicked!");
  }
  return <button onClick={handleClick}>Click me</button>;
}

// Exercise 22 – Component naming & case
export function ProfileCard(props) {
  return (
    <div className="profile-card">
      <h3>{props.name}</h3>
    </div>
  );
}

// Exercise 23 – JSX comments
export function Title() {
  return (
    <div>
      {/* Main title of the page */}
      <h1>JSX Practice</h1>
    </div>
  );
}

// ---------- Medium ----------

// Exercise 6 – JSX vs React.createElement
export const cardElement = React.createElement(
  "div",
  { className: "card" },
  React.createElement("h2", null, "Profile"),
  React.createElement("p", null, "Welcome to your profile page.")
);

// Exercise 7 – Using props in JSX
export function StudentCard(props) {
  return (
    <div className="student-card">
      <h3>{props.name}</h3>
      <p>Group: {props.group}</p>
    </div>
  );
}

// Exercise 8 – Destructuring props
export function CourseInfo({ title, credits }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Credits: {credits}</p>
    </div>
  );
}

// Exercise 9 – Conditional rendering with a ternary
export function Status({ isOnline }) {
  return <p>{isOnline ? "Online" : "Offline"}</p>;
}

// Exercise 10 – Conditional rendering with &&
export function Notification({ count }) {
  return (
    <div>
      <h2>Notifications</h2>
      {count > 0 && <p>You have {count} new notifications</p>}
    </div>
  );
}

// Exercise 11 – Rendering lists with keys
export function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}

// Exercise 14 – Passing arguments to handlers
function handleSelect(id) {
  console.log("Selected id:", id);
}
export const selectButton = (
  <button onClick={() => handleSelect(5)}>Select student</button>
);

// Exercise 15 – Inline styles
export function WarningBox() {
  return (
    <div style={{ backgroundColor: "yellow", padding: "10px" }}>Warning!</div>
  );
}

// Exercise 16 – Fragment instead of an extra <div>
export function Info() {
  return (
    <>
      <h2>About the course</h2>
      <p>This course teaches React basics.</p>
    </>
  );
}

// Exercise 17 – children prop
export function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-body">{children}</div>
    </div>
  );
}
export const jsxTopicCard = (
  <Card title="JSX Topic">
    <p>We are learning JSX today.</p>
  </Card>
);

// Exercise 18 – Spread props
const user = { name: "Aida", age: 19, group: "FE-01" };
export function UserProfile({ name, age, group }) {
  return (
    <p>
      {name}, {age} years old, group {group}
    </p>
  );
}
export const profileWithSpread = <UserProfile {...user} />;
export const profileExplicit = (
  <UserProfile name={user.name} age={user.age} group={user.group} />
);

// Exercise 19 – Expressions vs statements
export function Access({ isAdmin }) {
  return <div>{isAdmin ? <p>Welcome, admin!</p> : <p>Access denied</p>}</div>;
}

// Exercise 20 – Controlled input (minimal)
export function NameInput() {
  const [name, setName] = useState("");
  return (
    <div>
      <input
        aria-label="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}.</p>
    </div>
  );
}

// Exercise 24 – Complex JSX formatting (same logic, readable layout)
export function Dashboard({ user, notifications }) {
  return (
    <div>
      <h1>{user.name}'s Dashboard</h1>
      {notifications.length > 0 && (
        <p>You have {notifications.length} new notifications.</p>
      )}
    </div>
  );
}

// Exercise 25 – Predict the rendered output
// <p>{a + b}</p>                         → "5"
// <p>{a > b ? "a is bigger" : "..."}</p> → "b is bigger or equal"  (2 > 3 is false)
// <p>{false && "This text"}</p>          → ""  (empty: React renders nothing for false)
const a = 2;
const b = 3;
export function Example() {
  return (
    <div>
      <p>{a + b}</p>
      <p>{a > b ? "a is bigger" : "b is bigger or equal"}</p>
      <p>{false && "This text"}</p>
    </div>
  );
}

// ---------- Hard ----------

// Exercise 12 – Mapping without JSX
const students = ["Ali", "Aida", "Nurlan"];
export function StudentList() {
  return React.createElement(
    "ul",
    null,
    students.map((name, index) => React.createElement("li", { key: index }, name))
  );
}

// Exercise 21 – JSX and XSS safety
// dangerouslySetInnerHTML needs { __html: ... }. It bypasses React's escaping,
// so only pass HTML you trust (or sanitize it first, e.g. with DOMPurify).
export function HtmlBlock({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
