// 5.5 Toggle details
import { useState } from "react";

function CourseInfo() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="drill">
      <h3>Web Programming 1</h3>
      <button onClick={() => setShowDetails(!showDetails)} aria-expanded={showDetails}>
        {showDetails ? "Hide details" : "Show details"}
      </button>
      {showDetails && (
        <p>
          16 weeks · HTML, CSS, JavaScript and React · final project deployed to
          Vercel.
        </p>
      )}
    </div>
  );
}

export default CourseInfo;
