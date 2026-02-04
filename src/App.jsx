// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
/*import './App.css'

import Counter from './Counter';


function App() {
  return (
    <div style={{
      width: "300px",
      padding: "20px",
      marginTop: "50px",
      border: "2px solid white",
      borderRadius: "15px",
      textAlign: "left",
      backgroundColor: "#132429ff",
      color: "#e0e0e0",
      fontFamily: "sans-serif"
    }}>
      <Counter />
    </div>
  )
}
export default App*/
// import Header from "./Header";
// import Footer from "./Footer";
// import Sidebar from "./Sidebar";
// import Form from "./Form";
// import "./App.css";
// import "./index.css";

// function App() {
//   return (
//     <>
//     <div className="container"></div>
//       <Header />

//       <div className="layout">
//         <Sidebar />
//         <Form />
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default App;

// import MatchBoxGame from "./MatchBoxGame";
// import "./App.css";

// function App() {
//   return (
//     <div>
//       <MatchBoxGame />
//     </div>
//   );
// }

// export default App;
// import TodoPage from "./TodoPage";
// import "./App.css";
// function App() {
//   return (
//     <div>
//       <TodoPage />
//     </div>
//   );
// }

// export default App;
// import React from "react";
// import FetchData from "./FetchData";

// function App() {
//   return (
//     <div>
//       <h2>Fetch API Example</h2>
//       <FetchData />
//     </div>
//   );
// }

// export default App;
// import React from "react";
// import UsersTable from "./UsersTable";

// function App() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Fetch API Edit Example</h2>
//       <UsersTable />
//     </div>
//   );
// }

//
// import React from "react";
// import ExpenseTracker from "./ExpenseTracker";

// function App() {
//   return (
//     <div>
//       <h1>💰 Expense Tracker App</h1>
//       <ExpenseTracker />
//     </div>
//   );
// }

//  export default App;
// import { useEffect, useState } from "react";
// import MovieCard from "./MovieCard";
// import "./index.css";

// function App() {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     fetch("https://api.tvmaze.com/shows")
//       .then((res) => res.json())
//       .then((data) => {
//         setMovies(data.slice(0, 20)); // first 20 movies
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <div className="app">
//       <h1>🎬 Movie List</h1>

//       <div className="movie-container">
//         {movies.map((movie) => (
//           <MovieCard
//             key={movie.id}
//             poster={movie.image?.medium}
//             title={movie.name}
//             year={movie.premiered?.slice(0, 4)}
//             rating={movie.rating?.average}
//             language={movie.language}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
// import { useEffect, useState } from "react";
// import PokemonCard from "./PokemonCard";
// import "./index.css";

// function App() {
//   const [pokemon, setPokemon] = useState([]);

//   useEffect(() => {
//     fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
//       .then(res => res.json())
//       .then(data => {
//         console.log("👉 Pokemon List (basic data):", data);

//         const fetchDetails = data.results.map(p => {
//           console.log("Fetching details for 👉", p.name);
//           return fetch(p.url).then(res => res.json());
//         });

//         Promise.all(fetchDetails).then(details => {
//           console.log("✅ Full Pokemon Details:", details);
//           setPokemon(details);
//         });
//       });
//   }, []);

//   // 🔹 State update console
//   useEffect(() => {
//     console.log("🔄 Pokemon State Updated:", pokemon);
//   }, [pokemon]);

//   return (
//     <div className="app">
//       <h1>🟡 Pokémon App</h1>

//       <div className="pokemon-container">
//         {pokemon.map(p => {
//           console.log("🟢 Rendering Pokemon:", p.name); // JSX console
//           return (
//             <PokemonCard
//               key={p.id}
//               name={p.name}
//               image={p.sprites.front_default}
//               type={p.types[0].type.name}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default App;
import Child from "./child.jsx";

function App() {

  function getDataFromChild(data) {
    console.log("Data from Child:", data);
  }

  return (
    <div>
      <h1>Parent Component</h1>
      <Child sendData={getDataFromChild} />
    </div>
  );
}

export default App;





