import "./App.css";
import { NavLink } from "react-router";

function App() {
  return (
    <>
      <h1 className="bg-amber-700">This is router</h1>
      <NavLink to="/Contact" end>
        Contact
      </NavLink>
    </>
  );
}

export default App;
