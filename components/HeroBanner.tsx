// components/HeroBanner.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';

export default function HeroBanner({ movie }: { movie?: Movie }) {
  if (!movie) return null;
  const backdrop = movie.backdrop_path || movie.poster_path;
  const imageUrl = backdrop ? `https://image.tmdb.org/t/p/original${backdrop}` : '/placeholder.png';

  return (
    <section className="relative h-72 md:h-[520px] rounded overflow-hidden">
      <Image src={imageUrl} alt={movie.title ?? movie.name ?? 'Movie'} fill priority style={{ objectFit: 'cover' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="absolute bottom-8 left-6 max-w-2xl">
        <h1 className="text-2xl md:text-4xl font-bold">{movie.title ?? movie.name}</h1>
        <p className="mt-3 text-sm md:text-base line-clamp-3 max-w-xl">{movie.overview}</p>
        <div className="mt-4 flex gap-3">
          <Link href={`/movie/${movie.id}`} className="px-4 py-2 bg-white text-black rounded">View</Link>
        </div>
      </div>
    </section>
  );
}
