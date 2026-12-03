// 5.3 Environment & "Hello React"
function HelloReact() {
  const year = new Date().getFullYear();

  return (
    <section className="card">
      <h1>Introduction to React</h1>
      <p>
        React is a JavaScript library for building user interfaces out of small,
        reusable pieces called components. I describe what the page should look
        like for the current data, and React updates the browser for me when that
        data changes.
      </p>
      <footer className="muted">© {year} · Amina Shaidullaeva</footer>
    </section>
  );
}

export default HelloReact;
