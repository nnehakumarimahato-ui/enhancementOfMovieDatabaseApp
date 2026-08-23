import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movieDetails} = props
  const {id, title, posterPath, voteAverage} = movieDetails
  const imageUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/200x300?text=No+Image'

  return (
    <li className='movie-card'>
      <img src={imageUrl} alt={title} className='poster-img' />
      <h1 className='movie-title'>{title}</h1>
      <p className='rating'>Rating: {voteAverage}</p>
      <Link to={`/movie/${id}`}>
        <button type='button' className='view-details-btn'>
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard
