import { searchMovies, fetchTopRated } from "@/lib/omdb";
import MovieCard from "@/components/MovieCard";

export default async function Browse() {
  const topRated = await fetchTopRated();
  const action = await searchMovies("action");
  const drama = await searchMovies("drama");
  const horror = await searchMovies("horror");

  return (
    <main className="p-6 space-y-10">
      <h1 className="text-3xl font-bold">Browse Movies</h1>

      <section>
        <h2 className="text-xl font-semibold mb-4">Top Rated</h2>
        <MovieCard movies={topRated.Search} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Action</h2>
        <MovieCard movies={action.Search} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Drama</h2>
        <MovieCard movies={drama.Search} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Horror</h2>
        <MovieCard movies={horror.Search} />
      </section>
    </main>
  );
}
