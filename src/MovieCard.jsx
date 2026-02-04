function MovieCard({ poster, title, year, rating, language }) {
  return (
    <div className="movie-card">
      <img src={poster} alt={title} />

      <h3>{title}</h3>
      <p><b>Year:</b> {year || "N/A"}</p>
      <p><b>Rating:</b> {rating || "N/A"}</p>
      <p><b>Language:</b> {language}</p>
    </div>
  );
}

export default MovieCard;
