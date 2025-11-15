import { getMovieById } from "@/lib/omdb";
import Image from "next/image";

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const movie = await getMovieById(params.id);

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "/placeholder.png"; // fallback image

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">{movie.Title}</h1>

      <div className="mt-4 flex gap-6">
        <Image
          src={poster}
          alt={movie.Title}
          width={300}
          height={450}
        />

        <div>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
        </div>
      </div>
    </main>
  );
}


