import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'
import Header from './components/Header'
import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import SearchQuery from './components/SearchQuery'
import MovieDetailView from './components/MovieDetailView'
import MovieContext from './context/MovieContext'
import './App.css'

const API_KEY = 'f32342921307023080340237'

class App extends Component {
  state = {
    searchInput: '',
    searchResponse: {},
    isLoading: false,
  }

  onChangeSearchInput = input => {
    this.setState({searchInput: input})
  }

  getSearchResponse = async (page = 1) => {
    const {searchInput} = this.state
    if (!searchInput) return
    this.setState({isLoading: true})
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${searchInput}&page=${page}`,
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
    this.setState({searchResponse: updatedData, isLoading: false})
  }

  render() {
    const {searchInput, searchResponse, isLoading} = this.state

    return (
      <MovieContext.Provider
        value={{
          searchInput,
          searchResponse,
          isLoading,
          onChangeSearchInput: this.onChangeSearchInput,
          getSearchResponse: this.getSearchResponse,
        }}
      >
        <div className='app-container'>
          <Header />
          <Switch>
            <Route exact path='/' component={Popular} />
            <Route exact path='/top-rated' component={TopRated} />
            <Route exact path='/upcoming' component={Upcoming} />
            <Route exact path='/search' component={SearchQuery} />
            <Route exact path='/movie/:id' component={MovieDetailView} />
          </Switch>
        </div>
      </MovieContext.Provider>
    )
  }
}

export default App
