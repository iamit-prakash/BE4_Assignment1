import {useState} from "react"
import useFetch from "../useFetch";

const Movies = () => {
    const [successMessage, setSuccessMessage] = useState("")
const {data, loading, error} = useFetch("be-4-assignment1-sage.vercel.app/books")

//console.log(data)

const handleDelete = async (bookId) => {
     try {
    const response = await fetch(`http://localhost:3000/books/${bookId}`, {
        method: "DELETE"
    });

      if(!response.ok){
       throw "Failed to delete movie." 
      }

      const data = await response.json()
      if(data){
       setSuccessMessage("Movie deleted successfully.")
       window.location.reload();
      }

     } catch (error){
      console.log(error)  
     }
}

return (
    <div  className="container">
     <h2>All Books</h2>   
        <ul>
     {data?.map(book =>  (
      <li key={book._id}>{book.title}{" "}<button onClick={()=> handleDelete(book._id)}>Remove</button> </li>  
     ))}  
     </ul> 
     {successMessage}
    </div>
)
}
export default Movies;