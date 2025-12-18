import { useState,useRef } from "react";
import "./App.css";

function App() {
  const [grid, setGrid] = useState([
    { id: 1, isClicked: false, isVisible: true, order: -1 },
    { id: 2, isClicked: false, isVisible: true, order: -1 },
    { id: 3, isClicked: false, isVisible: true, order: -1 },
    { id: 4, isClicked: false, isVisible: true, order: -1 },
    { id: 5, isClicked: false, isVisible: false, order: -1 },
    { id: 6, isClicked: false, isVisible: false, order: -1 },
    { id: 7, isClicked: false, isVisible: true, order: -1 },
    { id: 8, isClicked: false, isVisible: true, order: -1 },
    { id: 9, isClicked: false, isVisible: true, order: -1 },
  ]);
  [1,2,3] //FIFO
  const counterRef = useRef(0);
  const handleClick = (boxIndex) => {
    counterRef.current ++
    const newGrid =[...grid];
    newGrid[boxIndex].isClicked = true;
    newGrid[boxIndex].order = counterRef.current;
    setGrid(newGrid);
    if(counterRef.current === 7){
      resetCounter();
    }
  };
  const resetCounter = () => {
    

  }
  return (
    <>
    <div className="container">
      {grid.map((el, idx) =>
      // return
        el.isVisible ? (
          <div
            key={idx}
            className={`box ${el.isClicked ? "black" : "white"}`}
            onClick={() => handleClick({idx})}
          >
            {el.id}
          </div>
        ) :(
          //  null
          <div key={idx}></div>
        )
      
        
      )}
      {/* counterRef.current = 0; */}
    </div>
    {/* counterRef.current = 0; */}
    </>
  );
  
}

export default App;

