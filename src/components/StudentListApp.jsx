// 5.6 Mini project: "E|C Student List"
import { useState } from "react";
import StudentFilter from "./StudentFilter.jsx";
import StudentList from "./StudentList.jsx";

const STUDENTS = [
  { id: 1, name: "Aida Uulu", track: "Software Engineering", isActive: true },
  { id: 2, name: "Nurlan Bekov", track: "Cybersecurity", isActive: false },
  { id: 3, name: "Amina Shaidullaeva", track: "Software Engineering", isActive: true },
  { id: 4, name: "Dastan Asanov", track: "Data Science", isActive: true },
  { id: 5, name: "Aigerim Tokonova", track: "Design", isActive: false },
];

function StudentListApp() {
  const [filter, setFilter] = useState("all");

  const visibleStudents =
    filter === "active" ? STUDENTS.filter((s) => s.isActive) : STUDENTS;

  return (
    <section className="card">
      <h2>Mini project: E|C Student List</h2>
      <StudentFilter filter={filter} onChange={setFilter} />
      <p className="muted">
        Showing {visibleStudents.length} of {STUDENTS.length} students
      </p>
      <StudentList students={visibleStudents} />
    </section>
  );
}

export default StudentListApp;
