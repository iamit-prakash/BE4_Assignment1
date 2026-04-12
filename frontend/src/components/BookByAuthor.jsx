import useFetch from "../useFetch"

const BookByAuthor = ({author}) => {
const {data, loading, error} = useFetch(`https://be-4-assignment1-sage.vercel.app/books/author/${author}`)

   if (loading) return <p>Loading...</p>
  if (error) return <p>Error occurred</p>

  return (
    <div className="container">
      <h2>Books by {author}</h2>
        <ul>
            {data?.map((book) => (
          <li key={book._id}>{book.title}</li>
          ))}
        </ul>
    </div>
  )
}

export default BookByAuthor;