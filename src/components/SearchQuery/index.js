import {Component} from 'react'
import Loader from 'react-loader-spinner'
import MovieContext from '../../context/MovieContext'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'
import './index.css'

class SearchQuery extends Component {
  state = {
    currentPage: 1,
  }

  render() {
    return (
      <MovieContext.Consumer>
        {value => {
          const {searchResponse, isLoading, getSearchResponse} = value
          const {results = [], totalPages = 1} = searchResponse
          const {currentPage} = this.state

          const onClickNext = () => {
            if (currentPage < totalPages) {
              const nextPage = currentPage + 1
              this.setState({currentPage: nextPage})
              getSearchResponse(nextPage)
            }
          }

          const onClickPrev = () => {
            if (currentPage > 1) {
              const prevPage = currentPage - 1
              this.setState({currentPage: prevPage})
              getSearchResponse(prevPage)
            }
          }

          return (
            <div className='page-container'>
              {isLoading ? (
                <div className='loader-container'>
                  <Loader
                    type='TailSpin'
                    color='#03b8e5'
                    height={50}
                    width={50}
                  />
                </div>
              ) : (
                <>
                  {results.length > 0 ? (
                    <>
                      <ul className='movies-grid'>
                        {results.map(movie => (
                          <MovieCard key={movie.id} movieDetails={movie} />
                        ))}
                      </ul>
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onClickNext={onClickNext}
                        onClickPrev={onClickPrev}
                      />
                    </>
                  ) : (
                    <p className='no-movies'>
                      No movies found. Try another search.
                    </p>
                  )}
                </>
              )}
            </div>
          )
        }}
      </MovieContext.Consumer>
    )
  }
}

export default SearchQuery
