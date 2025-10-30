import React from "react";
import Book from "./components/book";
import './App.css'

function App() {
const books = [
    { title: "JavaScript Basics", author: "John Smith", likes: 50, onshelf: true },
    { title: "React in Depth", author: "Sara Lee", likes: 120, onshelf: false },
    { title: "Coding Adventures", author: "Tom Green", likes: 80, onshelf: true },
  ];

  return (
    <div>
    <th1>Book List</th1>
    {books.map((book,index) => (
      <Book 
        key={index}
      index={index + 1}
        title={book.title} 
        author={book.author} 
        likes={book.likes} 
        onshelf={book.onshelf}
      />
    ))}
        
    </div>
  )
}

export default App
