function HighlightBox({ title = "Note", children }) {
  return (
    <aside className="highlight-box">
      <strong>{title}:</strong> {children}
    </aside>
  );
}

export default HighlightBox;
