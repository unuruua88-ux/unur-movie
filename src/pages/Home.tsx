import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import SiteControl from '../config/SiteControl';
import Navbar from '../components/Navbar';
import './Home.css';

interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  is_locked: boolean;
  category: string;
  created_at: string;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { userRole } = useAuth();

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data, error } = await supabase
        .from('movies')
        .select('id, title, description, thumbnail_url, is_locked, category, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMovies(data || []);
      
      // Set first movie as featured
      if (data && data.length > 0) {
        setFeaturedMovie(data[0]);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const canViewMovie = (movie: Movie) => {
    if (!movie.is_locked) return true;
    return userRole === 'admin' || userRole === 'member';
  };

  // Хайлт болон ангиллаар шүүх
  const query = search.trim().toLowerCase();
  const isFiltering = query !== '' || category !== '';
  const visibleMovies = movies.filter((m) =>
    (category === '' || m.category === category) &&
    `${m.title} ${m.description ?? ''}`.toLowerCase().includes(query)
  );
  const freeMovies = visibleMovies.filter((m) => !m.is_locked);
  const lockedMovies = visibleMovies.filter((m) => m.is_locked);

  // Зөвхөн кинотой ангиллын товчийг, SiteControl-ийн дарааллаар харуулна
  const usedCategories = [...new Set([...SiteControl.categories, ...movies.map((m) => m.category)])]
    .filter((c) => movies.some((m) => m.category === c));

  const clearFilters = () => {
    setSearch('');
    setCategory('');
  };

  if (loading) {
    return (
      <div className="home-wrapper">
        <Navbar />
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-wrapper">
      <Navbar />
      
      {/* Хайлт ба ангилал */}
      {movies.length > 0 && (
        <div className="movie-filters">
          <div className="search-box">
            <Icon icon="mdi:magnify" width="22" height="22" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Кино хайх..."
              aria-label="Кино хайх"
            />
          </div>
          <div className="category-chips">
            {['', ...usedCategories].map((c) => (
              <button
                key={c}
                type="button"
                className={`category-chip ${category === c ? 'active' : ''}`}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c || 'Бүгд'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero Section - Featured Movie (шүүж байх үед нуугдана) */}
      {featuredMovie && !isFiltering && (
        <div 
          className="hero-section" 
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(10,10,10,0.95)), url(${featuredMovie.thumbnail_url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="hero-content">
            <h1 className="hero-title">{featuredMovie.title}</h1>
            <p className="hero-description">{featuredMovie.description}</p>
            <div className="hero-buttons">
              {canViewMovie(featuredMovie) ? (
                <Link to={`/movie/${featuredMovie.id}`} className="btn-play">
                  <Icon icon="mdi:play-circle" width="28" height="28" />
                  Үзэх
                </Link>
              ) : (
                <Link to="/become-member" className="btn-play">
                  <Icon icon="mdi:lock-open" width="28" height="28" />
                  Member болох
                </Link>
              )}
              {featuredMovie.is_locked && (
                <span className="hero-badge">
                  <Icon icon="mdi:crown" width="18" height="18" />
                  Member контент
                </span>
              )}
            </div>
          </div>
        </div>
      )}
      
      <div className="movies-container">
        {movies.length === 0 ? (
          <div className="empty-state">
            <h2>🍿 Кино байхгүй байна</h2>
            <p>Удахгүй шинэ контент нэмэгдэнэ</p>
          </div>
        ) : visibleMovies.length === 0 ? (
          <div className="empty-state">
            <h2>Кино олдсонгүй</h2>
            <p>Өөр үгээр хайх эсвэл өөр ангилал сонгоно уу</p>
            <button type="button" className="category-chip" onClick={clearFilters}>
              Бүх киног харах
            </button>
          </div>
        ) : (
          <>
            {freeMovies.length > 0 && (
            <div className="movie-section">
              <h2 className="section-title">Үнэгүй кино</h2>
              <div className="movies-grid">
                {freeMovies.map((movie) => (
                  <Link key={movie.id} to={`/movie/${movie.id}`} className="movie-card">
                    <div className="movie-poster">
                      <img src={movie.thumbnail_url} alt={movie.title} />
                    </div>
                    <div className="movie-info">
                      <h3>{movie.title}</h3>
                      <p>{movie.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            )}
            {lockedMovies.length > 0 && (
              <div className="movie-section">
                <h2 className="section-title">
                  Member контент
                  {userRole !== 'admin' && userRole !== 'member' && (
                    <Link to="/request-membership" className="upgrade-link">Member болох</Link>
                  )}
                </h2>
                <div className="movies-grid">
                  {lockedMovies.map((movie) => {
                    const canView = canViewMovie(movie);
                    return (
                      <div key={movie.id} className="movie-card">
                        <Link to={canView ? `/movie/${movie.id}` : '/become-member'}>
                          <div className="movie-poster">
                            <img src={movie.thumbnail_url} alt={movie.title} />
                            {!canView && (
                              <div className="locked-overlay">
                                <Icon icon="mdi:lock" width="48" height="48" />
                                <p>Member эрх шаардлагатай</p>
                              </div>
                            )}
                          </div>
                        </Link>
                        <div className="movie-info">
                          <h3>{movie.title}</h3>
                          <p>{movie.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <footer className="privacy-link">
        <Link to="/privacy">Нууцлалын бодлого</Link>
      </footer>
    </div>
  );
}
