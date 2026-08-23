import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'

const API_KEY = 'f32342921307023080340237'

class MovieDetailView extends Component {
  state = {
    isLoading: true,
    movieData: {},
    castData: [],
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const movieResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
    )
    const movieDetails = await movieResponse.json()

    const castResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
    )
    const creditsDetails = await castResponse.json()

    const updatedMovieData = {
      title: movieDetails.title,
      posterPath: movieDetails.poster_path,
      voteAverage: movieDetails.vote_average,
      duration: movieDetails.runtime,
      genres: (movieDetails.genres || []).map(genre => genre.name).join(', '),
      releaseDate: movieDetails.release_date,
      overview: movieDetails.overview,
    }

    const updatedCastData = (creditsDetails.cast || []).map(each => ({
      id: each.id,
      originalName: each.original_name,
      character: each.character,
      profilePath: each.profile_path,
    }))

    this.setState({
      movieData: updatedMovieData,
      castData: updatedCastData,
      isLoading: false,
    })
  }

  render() {
    const {isLoading, movieData, castData} = this.state
    const {
      title,
      posterPath,
      voteAverage,
      duration,
      genres,
      releaseDate,
      overview,
    } = movieData

    return (
      <div className='details-container'>
        {isLoading ? (
          <div className='loader-container'>
            <Loader type='TailSpin' color='#03b8e5' height={50} width={50} />
          </div>
        ) : (
          <>
            <div className='movie-details-card'>
              <img
                src={`https://image.tmdb.org/t/p/w500${posterPath}`}
                alt={title}
                className='details-poster'
              />
              <div className='details-info'>
                <h1>{title}</h1>
                <p>Rating: {voteAverage}</p>
                <p>Duration: {duration} mins</p>
                <p>Genre: {genres}</p>
                <p>Release Date: {releaseDate}</p>
                <p>Overview: {overview}</p>
              </div>
            </div>
            <h2>Cast</h2>
            <ul className='cast-list'>
              {castData.map(cast => (
                <li key={cast.id} className='cast-item'>
                  <img
                    src={
                      cast.profilePath
                        ? `https://image.tmdb.org/t/p/w200${cast.profilePath}`
                        : 'https://via.placeholder.com/100x150?text=No+Image'
                    }
                    alt={cast.originalName}
                    className='cast-img'
                  />
                  <p>{cast.originalName}</p>
                  <p className='character'>as {cast.character}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default MovieDetailView
