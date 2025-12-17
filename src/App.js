import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from "react-icons/fa";

function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#f5f7fa", minHeight: "100vh" }}>
      
      <header
        style={{
          background: "#0f172a",
          color: "white",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1>Harsha Vardhan Reddy Chalamalla</h1>
        <p>Data Science | Full Stack | AI Enthusiast</p>

        {/* LINKS */}
        <div
          style={{
            marginTop: "15px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <a href="https://github.com/Harsha943vf" target="_blank" rel="noreferrer">
            <FaGithub size={28} color="white" />
          </a>

          <a
            href="https://www.linkedin.com/in/harsha-vardhan-reddy-chalamalla-0a7427256/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin size={28} color="white" />
          </a>

          <a href="mailto:chalamallaharsha@email.com">
            <FaEnvelope size={28} color="white" />
          </a>

          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            <FaFilePdf size={28} color="white" />
          </a>
        </div>
      </header>

      <section style={{ maxWidth: "900px", margin: "auto", padding: "30px" }}>
        <h2>About Me</h2>
        <div className="card">
          Final-year Data Science student with experience in Full Stack,
          Machine Learning, and Data Engineering.
        </div>

        <h2>Projects</h2>

        <div className="card">
          <h3>Real-Time Stock Forecasting</h3>
          <p>LSTM, BiLSTM, SVR with interactive dashboards.</p>
          <a
            href="https://github.com/Harsha943vf/real-time-stock-prediction"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <div className="card">
          <h3>Collaborative Code Editor</h3>
          <p>React + Node.js + Socket.io real-time editor.</p>
          <a
            href="https://github.com/Harsha943vf/Code-Together-Real-time-code-collaboration-editor"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <div className="card">
          <h3>FMCG Sales Data Pipeline (Databricks)</h3>
          <p>End-to-end ETL pipeline using PySpark, Delta Lake, AWS S3.</p>
          <a
            href="https://github.com/Harsha943vf/FMCG-Sales-Data-Pipeline-using-Databricks"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <div className="card">
          <h3>React State Management</h3>
          <p>Hands-on project demonstrating React state and component behavior.</p>
          <a
            href="https://github.com/Harsha943vf/react-state"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <div className="card">
          <h3>MoneyMate</h3>
          <p>Personal finance tracker for managing expenses and savings.</p>
          <a
            href="https://github.com/Harsha943vf/MoneyMate"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <div className="card">
          <h3>Sports Analysis</h3>
          <p>Data analysis and visualization on sports performance datasets.</p>
          <a
            href="https://github.com/Harsha943vf/Sports-Analysis"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> View Code
          </a>
        </div>

        <h2>Skills</h2>
        <div className="card">
          <strong>Programming:</strong> Python, Java, JavaScript <br />
          <strong>Frontend:</strong> React.js, HTML, CSS, State Management <br />
          <strong>Backend:</strong> Node.js <br />
          <strong>Data & ML:</strong> Machine Learning, Time-Series Forecasting
          (LSTM, BiLSTM, SVR) <br />
          <strong>Data Engineering:</strong> PySpark, Databricks, Delta Lake, ETL
          Pipelines <br />
          <strong>Databases:</strong> MySQL, MongoDB <br />
          <strong>Cloud & Tools:</strong> AWS, Git, GitHub
        </div>
        <h2>Certificates</h2>
        <div className="card">
          • MongoDB Certification<br />
          • Object-Oriented Programming (OOP)<br />
          • Data Science / Machine Learning Certifications<br />
          • Cloud / AWS Fundamentals
        </div>
      </section>
    </div>
  );
}

export default App;
