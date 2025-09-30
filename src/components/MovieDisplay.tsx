interface Props {
  movie: any;
}
const MovieDisplay: React.FC<Props> = ({ movie }) => {
  const loaded = () => {
    return (
      <div className="flex flex-col w-full bg-white shadow p-4 rounded-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col lg:flex-row w-full gap-3">
            <div className="bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-full lg:h-96 object-cover"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-4xl font-extrabold">{movie.Title}</h1>
              <h2 className="text-2xl font-extrabold text-pink-600">
                {"Genre: "}
                <span className="text-gray-500 font-light">{movie.Genre}</span>
              </h2>
              <h2 className="text-2xl font-extrabold text-blue-900">
                {"Released: "}
                <span className="text-gray-500 font-light">{movie.Year}</span>
              </h2>
              <h2 className="text-2xl font-extrabold text-amber-500">
                {"Actors: "}{" "}
                <span className="text-gray-500 font-light">{movie.Actors}</span>
              </h2>
              <h2 className="text-2xl font-extrabold text-purple-600">
                {"BoxOffice: "}
                <span className="text-gray-500 font-light">
                  {movie.BoxOffice}
                </span>
              </h2>
              <h2 className="text-2xl font-extrabold text-green-600">
                {"Country: "}
                <span className="text-gray-500 font-light">
                  {movie.Country}
                </span>
              </h2>
              <h2 className="text-2xl font-extrabold text-shadow-cyan-700">
                {"Director: "}
                <span className="text-gray-500 font-light">
                  {movie.Director}
                </span>
              </h2>
              <h2 className="text-2xl font-extrabold text-blue-900">
                {"Language: "}
                <span className="text-gray-500 font-light">
                  {movie.Language}
                </span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const loading = () => {
    return (
      <div className="w-full flex flex-col items-center justify-center">
        <h1>No Movie to Display</h1>
      </div>
    );
  };

  return movie && movie.Response === "True" ? loaded() : loading();
};

export default MovieDisplay;
