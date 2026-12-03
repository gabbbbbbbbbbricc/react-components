// 5.4 Props practice
function StudentCard({ name, group, favoriteSubject }) {
  return (
    <article className="student-card">
      <h3>{name}</h3>
      <p>Group: {group}</p>
      <p>Favorite subject: {favoriteSubject}</p>
    </article>
  );
}

export default StudentCard;
