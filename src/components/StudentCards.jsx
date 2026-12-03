import StudentCard from "./StudentCard.jsx";

// Data comes from App as a prop and is rendered with .map()
function StudentCards({ students }) {
  return (
    <section className="card">
      <h2>Student cards (props + .map)</h2>

      <h3 className="muted">Three cards written by hand</h3>
      <div className="grid">
        <StudentCard name="Aida" group="SE-101" favoriteSubject="Math" />
        <StudentCard name="Nurlan" group="SE-102" favoriteSubject="Physics" />
        <StudentCard name="Dastan" group="SE-101" favoriteSubject="Web Programming" />
      </div>

      <h3 className="muted">Rendered from an array</h3>
      <div className="grid">
        {students.map((s) => (
          <StudentCard
            key={s.id}
            name={s.name}
            group={s.group}
            favoriteSubject={s.favoriteSubject}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentCards;
