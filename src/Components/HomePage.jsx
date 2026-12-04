import React, { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMoviesPop } from "../features/movies/moviesPopularSlice";
import { fetchTopRatedMovies } from "../features/movies/topRatedMoviesSlice";
import { fetchTopRatedSeries } from "../features/series/topRatedSeriesSlice";
import { fetchSeries } from "../features/series/seriesSlice";
import { TopRated } from "./TopRated";
import { NavLink } from "react-router-dom";
import { LoadingOverlay } from "./LoadingOverlay";
import { Slider } from "./Slider";
import { fetchPersons } from "../features/persons/personsSlice";

export const HomePage = () => {
  const dispatch = useDispatch();
  const moviesPopular = useSelector((state) => state.moviesPopular);
  const seriesPopular = useSelector((state) => state.series);
  const { persons: trendingPersons } = useSelector((state) => state.persons);
  let favouriteShows = useSelector(
    (state) => state.favouritesShow
  ).favouritesShow;

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [series, setSeries] = useState([]);
  const [loadingS, setLoadingS] = useState(true);
  const [errorS, setErrorS] = useState(false);

  let [topRatedMovies, setTopRatedMovies] = useState([]);
  let [topRatedM_Loading, setTopRatedM_Loading] = useState(false);
  let [topRatedM_Error, setTopRatedM_Error] = useState("");

  let [topRatedSeries, setTopRatedSeries] = useState([]);
  let [topRatedS_Loading, setTopRatedS_Loading] = useState(false);
  let [topRatedS_Error, setTopRatedS_Error] = useState("");

  useEffect(() => {
    dispatch(fetchMoviesPop());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchSeries());
  }, [dispatch]);

  useEffect(() => {
    const moviesWithoutId = removeById(moviesPopular.moviesPopular, 1072790);
    setMovies(shuffleArray(moviesWithoutId).slice(0, 3));
    setLoading(moviesPopular.loading);
    setError(moviesPopular.error);
    //POP SERIES
    setSeries(shuffleArray([...seriesPopular.series]).slice(0, 3));
    setLoadingS(seriesPopular.loading);
    setErrorS(seriesPopular.error);
  }, [moviesPopular, seriesPopular]);

  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };
  const removeById = (array, idToRemove) => {
    return array.filter((item) => item.id !== idToRemove);
  };

  //---------fetch TOp rated movies ----------------

  useEffect(() => {
    dispatch(fetchTopRatedMovies());
  }, [dispatch]);
  const topRatedMoviesS = useSelector((state) => state.topRatedMovies);

  useEffect(() => {
    dispatch(fetchPersons({ type: "day" }));
  }, [dispatch]);

  const checkIsFavs = useCallback(
    (shows, type) => {
      if (!Array.isArray(favouriteShows)) {
        console.error("favouriteShows is not an array");
        return;
      }
      const updatedMovies = shows.map((movie) => {
        const isFavourite = favouriteShows.some(
          (show) => show.id === movie.id && show.show_type === type
        );
        return { ...movie, ischecked: isFavourite };
      });
      return updatedMovies;
    },
    [favouriteShows]
  );

  useEffect(() => {
    setTopRatedMovies(checkIsFavs(topRatedMoviesS.topRatedMovies, "movie"));
    setTopRatedM_Loading(topRatedMoviesS.loading);
    setTopRatedM_Error(topRatedMoviesS.error);
  }, [topRatedMoviesS, checkIsFavs]);

  //---------fetch TOp rated series ----------------

  useEffect(() => {
    dispatch(fetchTopRatedSeries());
  }, [dispatch]);
  const topRatedSeriesS = useSelector((state) => state.topRatedSeries);

  useEffect(() => {
    setTopRatedS_Loading(topRatedSeriesS.loading);
  }, [topRatedSeriesS]);

  useEffect(() => {
    setTopRatedSeries(checkIsFavs(topRatedSeriesS.topRatedSeries, "serie"));
    setTopRatedS_Loading(topRatedSeriesS.loading);
    setTopRatedS_Error(topRatedSeriesS.loading);
  }, [topRatedSeriesS, checkIsFavs]);

  //FOR THE TOP RATED (MOVIES)
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
  /* ------------------------------------------ */
  //FOR THE TOP RATED (SERIES)
  let containerRefS = useRef(null);
  let [isDraggingS, setIsDraggingS] = useState(false);
  let [startXS, setStartXS] = useState(0);
  let [scrollLeftS, setScrollLeftS] = useState(0);

  let handleMouseDownS = (e) => {
    setIsDraggingS(true);
    setStartXS(e.pageX - containerRefS.current.offsetLeft);
    setScrollLeftS(containerRefS.current.scrollLeft);
  };

  let handleMouseMoveS = (e) => {
    if (!isDraggingS) return;
    let x = e.pageX - containerRefS.current.offsetLeft;
    let walk = (x - startXS) * 1.5;
    containerRefS.current.scrollLeft = scrollLeftS - walk;
  };

  let handleMouseUpS = () => {
    setIsDraggingS(false);
  };

  return (
    <div className="homepage-container">
      {loading || topRatedS_Loading || topRatedM_Loading ? (
        <LoadingOverlay />
      ) : null}

      {!loading &&
      !error &&
      !loadingS &&
      !errorS &&
      !topRatedS_Loading &&
      !topRatedM_Loading ? (
        <Slider movies={movies} series={series} />
      ) : null}

      <div className="homepage-content-with-trending">
      <div className="homepage-rated-sections">
      <div className="top-rated-pad">
        <div className="top-rated-movies-tite">
          <div className="display-6">Top Rated Movies</div>
          <NavLink
            className="link-top-rated-more"
            to={`/movies-app/movies`}
            style={{ color: "white", textDecoration: "none" }}
          >
            Explore more Movies <i className="fas fa-caret-right"></i>
          </NavLink>
        </div>

        <div className="homepage-rated-row">
          <div
            ref={containerRef}
            className="top-rated-movies-container"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {topRatedMovies?.map((m) => (
              <TopRated
                key={m.id}
                id={m.id}
                poster_path={m.poster_path}
                title={m.title}
                ischecked={m.ischecked}
                year={m.release_date.slice(0, 4)}
                loading={topRatedM_Loading}
                error={topRatedM_Error}
              />
            ))}
          </div>
        </div>
      </div>

      {/* SERIES */}
      <div className="top-rated-pad">
        <div className="top-rated-movies-tite">
          <div className="display-6">Top Rated Series</div>
          <NavLink
            className="link-top-rated-more"
            to={`/movies-app/series`}
            style={{ color: "white", textDecoration: "none" }}
          >
            Explore more Series <i className="fas fa-caret-right"></i>
          </NavLink>
        </div>

        <div className="homepage-rated-row">
          <div
            ref={containerRefS}
            className="top-rated-movies-container"
            onMouseDown={handleMouseDownS}
            onMouseMove={handleMouseMoveS}
            onMouseUp={handleMouseUpS}
            onMouseLeave={handleMouseUpS}
          >
            {topRatedSeries?.map((m) => (
              <TopRated
                key={m.id}
                id={m.id}
                poster_path={m.poster_path}
                name={m.name}
                year={m.first_air_date.slice(0, 4)}
                ischecked={m.ischecked}
                loading={topRatedS_Loading}
                error={topRatedS_Error}
              />
            ))}
          </div>
        </div>
      </div>
      </div>
      <TrendingPersons people={trendingPersons} />
      </div>
    </div>
  );
};

const TrendingPersons = ({ people }) => (
  <aside className="trending-persons-panel">
    <h3>Trending Persons</h3>
    <div className="trending-persons-grid">
      {people.slice(0, 20).map((person) => (
        <NavLink
          key={person.id}
          to={`/movies-app/person/${person.id}`}
          className="trending-person-card"
          title={person.name}
        >
          <img
            src={
              person.profile_path
                ? `https://image.tmdb.org/t/p/original${person.profile_path}`
                : "/movies-app/cast-img-not-found.jpg"
            }
            alt={`${person.name} portrait`}
          />
          <span>{person.name}</span>
        </NavLink>
      ))}
    </div>
  </aside>
);
