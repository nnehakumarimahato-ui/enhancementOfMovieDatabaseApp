import {Link, withRouter} from 'react-router-dom'
import MovieContext from '../../context/MovieContext'
import './index.css'

const Header = props => (
  <MovieContext.Consumer>
    {value => {
      const {searchInput, onChangeSearchInput, getSearchResponse} = value

      const onSearch = e => {
        e.preventDefault()
        if (searchInput.trim()) {
          getSearchResponse(1)
          const {history} = props
          history.push('/search')
        }
      }

      return (
        <nav className='navbar'>
          <h1 className='logo-title'>movieDB</h1>
          <form className='search-form' onSubmit={onSearch}>
            <input
              type='text'
              className='search-input'
              placeholder='Search movie...'
              value={searchInput}
              onChange={e => onChangeSearchInput(e.target.value)}
            />
            <button type='submit' className='search-btn'>
              Search
            </button>
          </form>
          <ul className='nav-menu'>
            <li className='nav-item'>
              <Link to='/' className='nav-link'>
                Popular
              </Link>
            </li>
            <li className='nav-item'>
              <Link to='/top-rated' className='nav-link'>
                Top Rated
              </Link>
            </li>
            <li className='nav-item'>
              <Link to='/upcoming' className='nav-link'>
                Upcoming
              </Link>
            </li>
          </ul>
        </nav>
      )
    }}
  </MovieContext.Consumer>
)

export default withRouter(Header)
