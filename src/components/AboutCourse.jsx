// 5.4 Component library composed into an "About this Course" page
import Title from "./Title.jsx";
import Subtitle from "./Subtitle.jsx";
import Paragraph from "./Paragraph.jsx";
import HighlightBox from "./HighlightBox.jsx";

function AboutCourse() {
  return (
    <section className="card">
      <Title>About this Course</Title>
      <Subtitle>Web Programming 1: Front-end Development with React</Subtitle>
      <Paragraph>
        We start with how the web works, then learn HTML, CSS and JavaScript, and
        finish the semester by building single-page applications with React.
      </Paragraph>
      <Paragraph>
        Module 1 covers the foundations (HTML, CSS, Bootstrap, JavaScript, ES6).
        Module 2 is all about React: components, props, state, hooks and deployment.
      </Paragraph>
      <HighlightBox title="Final project">
        A React app built in a team and deployed to Vercel.
      </HighlightBox>
    </section>
  );
}

export default AboutCourse;
