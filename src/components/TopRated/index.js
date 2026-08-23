import {Component} from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'
import './index.css'

const API_KEY = 'f32342921307023080340237'

class TopRated extends Component {
  state = {
    isLoading: true,
    moviesData: {},
    currentPage: 1,
  }

  componentDidMount() {
    this.getTopRatedMovies()
  }

  getTopRatedMovies = async (page = 1) => {
    this.setState({isLoading: true})
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
    )
    const data = await response.json()
    const updatedData = {
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: (data.results || []).map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        voteAverage: movie.vote_average,
      })),
    }
    this.setState({
      isLoading: false,
      moviesData: updatedData,
      currentPage: page,
    })
  }

  onClickNext = () => {
    const {currentPage, moviesData} = this.state
    if (currentPage < moviesData.totalPages) {
      this.getTopRatedMovies(currentPage + 1)
    }
  }

  onClickPrev = () => {
    const {currentPage} = this.state
    if (currentPage > 1) {
      this.getTopRatedMovies(currentPage - 1)
    }
  }

  render() {
    const {isLoading, moviesData, currentPage} = this.state
    const {results, totalPages} = moviesData

    return (
      <div className='page-container'>
        {isLoading ? (
          <div className='loader-container'>
            <Loader type='TailSpin' color='#03b8e5' height={50} width={50} />
          </div>
        ) : (
          <>
            <ul className='movies-grid'>
              {results.map(movie => (
                <MovieCard key={movie.id} movieDetails={movie} />
              ))}
            </ul>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onClickNext={this.onClickNext}
              onClickPrev={this.onClickPrev}
            />
          </>
        )}
      </div>
    )
  }
}

export default TopRated
