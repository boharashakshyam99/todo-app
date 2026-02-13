import "./App.css";
import { Route, Routes } from "react-router-dom";
import Todo from "./page/Todo";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Todo />} />
      </Routes>
    </>
  );
}

export default App;
