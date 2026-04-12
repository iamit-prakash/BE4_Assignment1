const express = require("express")
const app = express()
const cors = require("cors");

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};
app.use(cors(corsOptions));

const {intializeDatabase} = require("./db/db.connect")
const Book = require("./models/books.models")

app.use(express.json())

intializeDatabase()

async function createBook(newBook){
    try {
   const book = new Book(newBook)
   const saveBook = await book.save() 
   return saveBook
    } catch (error){
        throw error
    }
}

app.post("/books", async (req, res)=> {
 try {
   const savedBook = await  createBook(req.body)
   res.status(201).json({message: "Book  added successfully.", book: savedBook})
 }  catch (error){
    res.status(500).json({error: "Failed to fetch Book."})
 }
}
)

// Ques 3:
async function readByAllbooks(){
    try {
  const allBooks = await Book.find()
  return allBooks
    } catch (error){
        throw error
    }
}

app.get("/books", async (req, res)=> {
    try {
   const allBooks = await readByAllbooks()
   if(allBooks.length != 0){
    res.json(allBooks)
   } else {
    res.status(404).json({error: "Book not found."})
   }
    } catch (error){
        res.status(500).json({error: "Failesd to fetch Book."})
    }
})

// ques 4:
async function  readByTitle(bookTitle){
    try {
 const readByTitle = await Book.findOne({title: bookTitle})
 return readByTitle
    } catch (error){
        throw error
    }
}

app.get("/books/:titleName", async  (req, res)=> {
    try {
   const bookByTitle = await readByTitle(req.params.titleName)
   if(bookByTitle){
    res.json(bookByTitle)
   } else {
    res.status(404).json({error: "book not found."})
   }
    } catch (error){
        res.status(500).json({error: "Failed to fetch Book"})
    }
})

// Ques 5:
async function readByAuthor(authorName){
   try {
   const bookByAuthor = await Book.find({author: authorName})
   return bookByAuthor
   } catch (error){
     throw error
   }
}

app.get("/books/author/:authorName", async (req, res)=> {
    try {
  const bookByAuthor = await readByAuthor(req.params.authorName)
  if(bookByAuthor.length != 0){
     res.json(bookByAuthor)
  } else {
    res.status(404).json({error: "book not found."})
  }
    } catch (error){
    res.status(500).json({error: "Failed to fetch author"})
    }
})

// Ques 6:
async function readByGenre(genreName){
    try{
   const readByGenre = await Book.find({genre: genreName})
     return readByGenre
    } catch (error){
        throw error
    }
}

app.get("/books/genre/:genreName", async (req, res)=> {
  try {
const genre = await readByGenre(req.params.genreName)
if(genre.length != 0){
    res.json(genre)
} else {
    res.status(404).json({error: "Genre not Found"})
}
  } catch (error){
    res.status(500).json({error: "Failed to fetch book"})
  }
})

// Ques 7:
async function readBookByReleaseYear(year){
    try {
   const bookByReleaseYear = await Book.find({publishedYear: year})
    return bookByReleaseYear
    } catch (error){
        throw error 
    }
} 

app.get("/books/releaseYear/:year" , async (req, res)=> {
    try {
  const books = await readBookByReleaseYear(req.params.year)
  if(books.length != 0){
    res.json(books)
  } else {
    res.status(404).json({error: "Release Year not found."})
  }
    } catch (error){
    res.status(500).json({error: "Failed to Fatch book"})
    }
})

// Ques 8:
async function updateBookRating(bookId, dataToUpdate){
    try {
   const bookRating = await Book.findByIdAndUpdate(bookId, dataToUpdate, {new: true})
   return bookRating;
    } catch(error){
        throw error
    }
}

app.post("/books/:bookId", async (req, res)=> {
   try {
const bookUpdate = await updateBookRating(req.params.bookId, req.body)
if(bookUpdate){
    res.status(201).json({message: "Book update successfully", bookUpdate: bookUpdate})
} else {
    res.status(404).json({error: "book not found."})
}
   } catch (error){
    res.status(500).json({error: "Failed to update book"})
   }
})

// Ques9:
async function updateBook(bookId, dataToUpdate){
    try {
  const updatedBook = await Book.findByIdAndUpdate(bookId, dataToUpdate, {new: true})
  return updatedBook;
    } catch(error){
        throw error
    }
}

app.post("/books/:bookId", async(req, res)=> {
    try {
  const updatedBook = await  updateBook(req.params.bookId, req.body)
  if(updatedBook){
    res.status(201).json({message: "Book updated successfully", updatedBook: updatedBook})
  } else {
    res.status(404).json({error: "Book not found"})
  }
    } catch (error){
        res.status(500).json({error: "Failed to update book"})
    }
})

// Ques 10:
async function deleteBook(bookId){
    try {
const deletedBook = await Book.findByIdAndDelete(bookId)
return deletedBook
    } catch (error){
        console.log(error)
    }
}

app.delete("/books/:bookId", async (req, res)=> {
    try {
  const deletedBook = await deleteBook(req.params.bookId)
  if(deletedBook){
    res.status(200).json({message: "Book deleted successfully"})
  } 
 } catch (error){
    res.status(500).json({error: "Failed to deleted  book"})
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`Server is runing on ${PORT}`)
})

