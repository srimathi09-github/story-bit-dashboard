// components/MovieCard.tsx
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Movie } from '@/types/movie';

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : '/placeholder.png';
  return (
    <Link href={`/movie/${movie.id}`} className="block min-w-[140px] md:min-w-[160px] group">
      <div className="rounded overflow-hidden transition-transform duration-300 transform group-hover:scale-105 group-hover:shadow-lg">
        <Image src={poster} alt={movie.title ?? movie.name ?? 'Poster'} width={200} height={300} style={{ objectFit: 'cover' }} />
      </div>
      <h4 className="mt-2 text-sm line-clamp-2">{movie.title ?? movie.name}</h4>
    </Link>
  );
}
