import './App.css'
import Books from  "./components/Books"
import BookByTitle from "./components/BookByTitle"
import BookByAuthor from "./components/BookByAuthor"
import AddMovieForm from "./components/AddBookForm"

export default function App(){
   return (
    <main>
      <AddMovieForm />
    <Books />
    <BookByTitle title="Shoe Dog" />
    <BookByAuthor author="Harper Lee" />
    
    </main>
   )
}