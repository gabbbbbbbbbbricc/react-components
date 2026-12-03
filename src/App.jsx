import HelloReact from "./components/HelloReact.jsx";
import AboutCourse from "./components/AboutCourse.jsx";
import StudentCards from "./components/StudentCards.jsx";
import Counter from "./components/Counter.jsx";
import CourseInfo from "./components/CourseInfo.jsx";
import LivePreview from "./components/LivePreview.jsx";
import StudentListApp from "./components/StudentListApp.jsx";
import JsxExercises from "./exercises/JsxExercises.jsx";
import "./App.css";

const students = [
  { id: 1, name: "Amina", group: "SE-102", favoriteSubject: "Web Programming" },
  { id: 2, name: "Aigerim", group: "SE-101", favoriteSubject: "Design" },
  { id: 3, name: "Bakyt", group: "SE-103", favoriteSubject: "Databases" },
  { id: 4, name: "Elnura", group: "SE-102", favoriteSubject: "Algorithms" },
];

function App() {
  return (
    <div className="page">
      <nav className="top-nav" aria-label="Sections">
        <a href="#hello">Hello React</a>
        <a href="#about">Components</a>
        <a href="#cards">Props</a>
        <a href="#state">State</a>
        <a href="#mini">Mini project</a>
        <a href="#jsx">JSX</a>
      </nav>

      <main>
        <div id="hello"><HelloReact /></div>
        <div id="about"><AboutCourse /></div>
        <div id="cards"><StudentCards students={students} /></div>

        <section id="state" className="card">
          <h2>State &amp; interactivity drills</h2>
          <div className="grid">
            <Counter />
            <CourseInfo />
            <LivePreview />
          </div>
        </section>

        <div id="mini"><StudentListApp /></div>
        <div id="jsx"><JsxExercises /></div>
      </main>
    </div>
  );
}

export default App;
