import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Test from "./pages/Test.tsx";
import Student from "./pages/Student.tsx";
import Lists from "./components/common/Lists.tsx";
import Generic from "./components/practise/Generic.tsx";
import Game from "./pages/Game.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Test/> */}
    {/* <Student /> */}
    {/* <Lists /> */}
    {/* <Generic /> */}
    <Game />
  </StrictMode>
);
