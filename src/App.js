import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import { HomePage } from "./Components/HomePage";
import { MoviesPopular } from "./Components/MoviesPopular";
import { Series } from "./Components/Series";
import { OneMovie } from "./Components/OneMovie";
import { OneSerie } from "./Components/OneSerie";
import { FavouritesShows } from "./Components/FavouritesShows";
import { Footer } from "./Components/Footer";
import { PopularPersons } from "./Components/PopularPersons";
import { Person } from "./Components/Person";
import "./style/App.css";
import "./style/style-heart.css";
import "./style/style-search.css";
function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies-react-app" element={<HomePage />} />
        <Route path="/movies" element={<MoviesPopular />} />
        <Route path="/series" element={<Series />} />
        <Route
          path="/favourite-shows"
          element={<FavouritesShows />}
        />
        <Route path="/person" element={<PopularPersons />} />
        <Route path="/movies/:id" element={<OneMovie />} />
        <Route path="/series/:id" element={<OneSerie />} />
        <Route path="/persons" element={<PopularPersons />} />
        <Route path="/person/:id" element={<Person />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
