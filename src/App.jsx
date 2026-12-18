import { Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import Guestbook from "./pages/Guestbook";

// Country data (an array of country objects)
import localData from "../localData.json";

import "./App.css";

function App() {
  return (
    <>
      {/* HEADER: shows on every page */}
      <header className="header">
        <Link to="/" className="header-title">
          Where in the world?
        </Link>

        <nav>
          <Link to="/guestbook" className="header-link">
            Guestbook
          </Link>
        </nav>
      </header>

      {/* ROUTES: shows the page that matches the URL */}
      <main>
        <Routes>
          <Route path="/" element={<Home countries={localData} />} />
          <Route
            path="/guestbook"
            element={<Guestbook countries={localData} />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
