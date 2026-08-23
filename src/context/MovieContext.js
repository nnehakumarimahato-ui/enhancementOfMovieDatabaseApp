import React from 'react'

const MovieContext = React.createContext({
  searchInput: '',
  searchResponse: {},
  onChangeSearchInput: () => {},
  getSearchResponse: () => {},
})

export default MovieContext
