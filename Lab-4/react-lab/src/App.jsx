import { BrowserRouter } from "react-router-dom";
import Q1 from "./components/Q1";
import Q2 from "./components/Q2";
import Q3 from "./components/Q3";
import Q4 from "./components/Q4";
import Q5 from "./components/Q5";
import "./App.css"; // import CSS

function App() {
  return (
    <BrowserRouter>
      <div>
        

        <div className="grid-container">
          <div className="task-card">
            <Q1 />
          </div>
          <div className="task-card">
            <Q2 />
          </div>
          <div className="task-card">
            <Q3 />
          </div>
          <div className="task-card">
            <Q4 />
          </div>
          <div className="task-card">
            <Q5 />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;