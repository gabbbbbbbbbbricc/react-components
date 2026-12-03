// 5.6 Mini project — list with keys + conditional styling
function StudentList({ students }) {
  if (students.length === 0) {
    return <p className="muted">No students to show.</p>;
  }

  return (
    <ul className="student-list">
      {students.map((s) => (
        <li key={s.id} className={s.isActive ? "active" : "inactive"}>
          <span>{s.name}</span>
          <span className="track">{s.track}</span>
          <span className="status">{s.isActive ? "Active" : "Inactive"}</span>
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
