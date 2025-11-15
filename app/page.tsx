import { searchMovies } from "@/lib/omdb";
import MovieRow from "@/components/MovieRow";
import { fetchTopRated } from "@/lib/omdb";



export default async function Home() {
  const popular = await searchMovies("marvel");  // demo category
  const trending = await searchMovies("batman");
  const comedy = await searchMovies("comedy");

  return (
    <main className="p-6 space-y-10">
      <h1 className="text-3xl font-bold">Streaming Dashboard</h1>

      <section>
        <h2 className="text-xl font-semibold mb-4">Popular Movies</h2>
        <MovieRow movies={popular.Search} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Trending</h2>
        <MovieRow movies={trending.Search} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Comedy</h2>
        <MovieRow movies={comedy.Search} />
      </section>
    </main>
  );
}

