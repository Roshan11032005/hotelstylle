import { Routes, Route } from "react-router-dom";
import Home from "./Portal";
import Movie from "./Movie"
import Hotel from "./Hotel"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie" element ={<Movie/>}/>
      <Route path = "/hotel" element={<Hotel/>}/>
    </Routes>
  );
}

export default App;
