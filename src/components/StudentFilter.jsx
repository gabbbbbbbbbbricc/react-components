// 5.6 Mini project — filter buttons
const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active only" },
];

function StudentFilter({ filter, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filter students">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={filter === f.value ? "selected" : ""}
          aria-pressed={filter === f.value}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default StudentFilter;
