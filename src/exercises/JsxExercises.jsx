// Renders every JSX exercise so the results can be checked in the browser.
import * as A from "./partA.js";
import * as B from "./partB.jsx";
import * as C from "./partC.jsx";

function Demo({ label, children }) {
  return (
    <div className="demo">
      <span className="demo-label">{label}</span>
      <div className="demo-body">{children}</div>
    </div>
  );
}

function JsxExercises() {
  return (
    <section className="card">
      <h2>JSX exercises</h2>

      <details open>
        <summary>Part A – without JSX (React.createElement)</summary>
        <div className="demo-grid">
          <Demo label="A1">{A.a1}</Demo>
          <Demo label="A2">{A.a2}</Demo>
          <Demo label="A3">{A.a3}</Demo>
          <Demo label="A4"><A.Greeting name="Amina" /></Demo>
          <Demo label="A5"><A.TopicList /></Demo>
          <Demo label="A6"><A.App /></Demo>
          <Demo label="A7">{A.a7}</Demo>
          <Demo label="A8"><A.Info /></Demo>
        </div>
      </details>

      <details>
        <summary>Part B – fixed JSX errors</summary>
        <div className="demo-grid">
          <Demo label="B1"><B.Header /></Demo>
          <Demo label="B2"><B.BadComponent /></Demo>
          <Demo label="B3"><B.ImageCard /></Demo>
          <Demo label="B4"><B.Status isOnline /><B.Status isOnline={false} /></Demo>
          <Demo label="B5"><B.UserCard name="Aida" /></Demo>
          <Demo label="B6"><B.LoginForm /></Demo>
          <Demo label="B7">
            <B.TodoList todos={[{ id: 1, text: "Learn JSX" }, { id: 2, text: "Learn props" }]} />
          </Demo>
          <Demo label="B8"><B.Box /></Demo>
          <Demo label="B9"><B.Counter /></Demo>
          <Demo label="B10"><B.HtmlBlock html="<em>Trusted</em> <strong>HTML</strong>" /></Demo>
        </div>
      </details>

      <details>
        <summary>Part C – JSX practice (1–25)</summary>
        <div className="demo-grid">
          <Demo label="1">{C.titleElement}</Demo>
          <Demo label="2">{C.helloElement}</Demo>
          <Demo label="3"><C.Header /></Demo>
          <Demo label="4"><C.Greeting /></Demo>
          <Demo label="5"><C.Avatar /></Demo>
          <Demo label="6">{C.cardElement}</Demo>
          <Demo label="7"><C.StudentCard name="Aida" group="SE-101" /></Demo>
          <Demo label="8"><C.CourseInfo title="Web Programming 1" credits={6} /></Demo>
          <Demo label="9"><C.Status isOnline /><C.Status isOnline={false} /></Demo>
          <Demo label="10"><C.Notification count={3} /><C.Notification count={0} /></Demo>
          <Demo label="11">
            <C.TaskList tasks={[{ id: 1, title: "Read docs" }, { id: 2, title: "Practice" }]} />
          </Demo>
          <Demo label="12"><C.StudentList /></Demo>
          <Demo label="13"><C.Clicker /></Demo>
          <Demo label="14">{C.selectButton}</Demo>
          <Demo label="15"><C.WarningBox /></Demo>
          <Demo label="16"><C.Info /></Demo>
          <Demo label="17">{C.jsxTopicCard}</Demo>
          <Demo label="18">{C.profileWithSpread}{C.profileExplicit}</Demo>
          <Demo label="19"><C.Access isAdmin /><C.Access isAdmin={false} /></Demo>
          <Demo label="20"><C.NameInput /></Demo>
          <Demo label="21"><C.HtmlBlock html="<b>bold</b> from a trusted string" /></Demo>
          <Demo label="22"><C.ProfileCard name="Nurlan" /></Demo>
          <Demo label="23"><C.Title /></Demo>
          <Demo label="24">
            <C.Dashboard user={{ name: "Aida" }} notifications={["a", "b"]} />
          </Demo>
          <Demo label="25"><C.Example /></Demo>
        </div>
      </details>
    </section>
  );
}

export default JsxExercises;
