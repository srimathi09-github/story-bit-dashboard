"use client";

import Link from "next/link";
import Image from "next/image";

export default function MovieRow({ movies }: { movies: any[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto py-4">
      {movies?.map((m) => (
        <Link key={m.imdbID} href={`/movie/${m.imdbID}`}>
          <div className="min-w-[150px]">
            <Image
              src={m.Poster}
              alt={m.Title}
              width={150}
              height={220}
              className="rounded-lg"
            />
            <p className="mt-2 text-sm">{m.Title}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

