import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Notes from "./notes";
import Note from "./Note";

function App() {
  return (
    <div>
      <Header />

      {Note.map((noteItem) => (
        <Notes
          key={noteItem.key}
          title={noteItem.title}
          content={noteItem.content}
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
