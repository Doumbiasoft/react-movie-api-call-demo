import { useEffect, useState } from "react";
import Form from "./components/Form";
import MovieDisplay from "./components/MovieDisplay";

function App() {
  const apiKey = import.meta.env.VITE_API_KEY;

  const [movie, setMovie] = useState(null);

  const getMovie = async (searchTerm: any) => {
    const response = await fetch(
      `http://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`
    );
    const data = await response.json();
    setMovie(data);
  };

  useEffect(() => {
    getMovie("Clueless");
  }, []);

  return (
    <div className="flex space-y-2 flex-col gap-x-4 bg-gray-50 p-6 w-full min-h-screen items-center">
      <div className="w-full max-w-4xl flex flex-col gap-5">
        <Form moviesearch={getMovie} />
        <MovieDisplay movie={movie} />
      </div>
    </div>
  );
}

export default App;
