import StarRating from "./StarRating";

function App() {
  return (
  <div className="App">
    <h1>Học React: Star Rating Component</h1>
    {/* Gọi component và truyền props noOfStars */}
    <StarRating noOfStars={5} />

  </div>
  );
}

export default App;