const API_KEY = process.env.OMDB_API_KEY;

export async function searchMovies(query: string) {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`OMDb fetch failed: ${res.status}`);
  }

  return res.json();
}

export async function getMovieById(id: string) {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`OMDb movie fetch failed: ${res.status}`);
  }

  return res.json();
}

// Optional "top rated" simulation
export async function fetchTopRated() {
  return searchMovies("top");
}

