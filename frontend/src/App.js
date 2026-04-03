import React, { useEffect } from "react";

function App() {

  useEffect(() => {
    fetch("https://paris-backend.onrender.com")
      .then(res => res.text())
      .then(data => console.log(data));
  }, []);

  return (
    <div>
      <h1>My College Project</h1>
    </div>
  );
}

export default App;