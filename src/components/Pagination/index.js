import './index.css'

const Pagination = props => {
  const {currentPage, totalPages, onClickNext, onClickPrev} = props

  return (
    <div className='pagination-container'>
      <button
        type='button'
        className='pagination-btn'
        onClick={onClickPrev}
        disabled={currentPage === 1}
      >
        Prev
      </button>
      <p className='page-number'>{currentPage}</p>
      <button
        type='button'
        className='pagination-btn'
        onClick={onClickNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
