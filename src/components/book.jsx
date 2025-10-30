import React from "react";

function Book(props) {
  const style = {
    backgroundColor: props.onshelf ? "#d4edda" : "#f8d7da", // ירוק אם על המדף, אדום אם לא
    fontSize: props.likes > 100 ? "20px" : "16px", // פונט גדול אם מעל 100 לייקים
    margin: "10px",
    padding: "10px",
    borderRadius: "10px",
  };

  return (
    <div style={style}>
      <h3>{props.index}. {props.title}</h3>
      <p>מאת: {props.author}</p>
      <p>לייקים: {props.likes}</p>
      <p>על המדף: {props.onshelf ? "כן" : "לא"}</p>
    </div>
  );
}

export default Book;
