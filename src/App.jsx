import { useEffect } from "react";
import Home from "./pages/Home";
import "./App.css";
import { warmupApi } from "./services/api";

function App() {
   useEffect(() => {
      warmupApi().catch(() => {});
    }, []);

  return <Home />;
}

export default App;
