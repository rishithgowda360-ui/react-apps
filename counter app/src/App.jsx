import { useState, useEffect } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const [selectedCar, setSelectedCar] = useState("");
  const [newCar, setNewCar] = useState("");
  const [cars, setCars] = useState([ "Tesla", "BMW", "Audi", "Mercedes", "Ferrari" ]);
  const [searchCar, setSearchCar] = useState("");
  const [temperature, setTemperature] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(32);
  const [textColor, setTextColor] = useState("#000000");
  const [hexColor, setHexColor] = useState("#000000");
  const colors = [ "#FF0000", "#0000FF", "#008000", "#FFFF00", "#FFA500", "#800080", "#000000", "#00ffdd", ];

  useEffect(() => {
    document.title = `Counter App - ${count}`;
  }, [count]);

  function handleInputChange(event) {
    setInputValue(event.target.value);
  }

  function handleInputChange2(event) {
    setInputValue2(event.target.value);
  }

  function handleAddition() {
  if (inputValue === "" || inputValue2 === "") {
    alert("Please enter both numbers.");
    return;
  }

  setCount(Number(inputValue) + Number(inputValue2));
}

function handleSubtraction() {
  if (inputValue === "" || inputValue2 === "") {
    alert("Please enter both numbers.");
    return;
  }

  setCount(Number(inputValue) - Number(inputValue2));
}

function handleMultiply() {
  if (inputValue === "" || inputValue2 === "") {
    alert("Please enter both numbers.");
    return;
  }

  setCount(Number(inputValue) * Number(inputValue2));
}

function handleDivide() {
  if (inputValue === "" || inputValue2 === "") {
    alert("Please enter both numbers.");
    return;
  }

  if (Number(inputValue2) === 0) {
    alert("Cannot divide by zero.");
    return;
  }

  setCount(Number(inputValue) / Number(inputValue2));
}

  function handleReset() {
    setCount(0);
    setInputValue("");
    setInputValue2("");
  }

  function handleAddCar() {

  if (newCar.trim() === "") {
    return;
  }

  if (cars.includes(newCar)) {
  alert("Car already exists.");
  return;
}

  setCars([...cars, newCar]);

  setNewCar("");
}

function handleEditCar() {

  if (selectedCar === "") {
    alert("Please select a car to edit.");
    return;
  }

  if (newCar.trim() === "") {
    alert("Please enter a new car name.");
    return;
  }

  const updatedCars = cars.map((car) => {
  if (car === selectedCar) {
    return newCar;
  } else {
    return car;
  }
});

  setCars(updatedCars);
  setSelectedCar(newCar);
  setNewCar("");
}

function handleDeleteCar() {

  if (selectedCar === "") {
    alert("Please select a car");
    return;
  }

  const isConfirmed = window.confirm(
  `Are you sure you want to delete "${selectedCar}"?`
);

  if (!isConfirmed) {
    return;
  }

  const updatedCars = cars.filter((car) => car !== selectedCar);

  setCars(updatedCars);

  setSelectedCar("");
} 

  function handleSelectCar(event) {

  const selected = event.target.value;

  setSelectedCar(selected);

  setNewCar(selected);
  }

//   function handleFahrenheitChange(event) {
//   const value = event.target.value;
//   setFahrenheit(value);
//   if (value === "") {
//     return;
//   }
//   const celsiusValue = (Number(value) - 32) * 5 / 9;
//   setTemperature(celsiusValue);
// }
function handleFahrenheitChange(event) {
  const fahrenheitValue = Number(event.target.value);
  if (fahrenheitValue > 212) {
    return;
  }
  setFahrenheit(fahrenheitValue);
  const celsiusValue = (fahrenheitValue - 32) * 5 / 9;
  setTemperature(celsiusValue);
}

function handleTemperatureChange(event) {
  const celsiusValue = Number(event.target.value);
  setTemperature(celsiusValue);
  const fahrenheitValue = celsiusValue * 9 / 5 + 32;
  setFahrenheit(fahrenheitValue.toFixed(2));
}

function getTemperatureStatus() {
  if (temperature < 20) {
    return "Very Cold";
  } else if (temperature < 30) {
    return "Cold";
  } else if (temperature < 40) {
    return "Comfortable";
  } else if (temperature < 50) {
    return "Hot";
  } else {
    return "Very Hot";
  }
}

  function handleColorClick(color) {
  setTextColor(color);
  setHexColor(color);
}

function handleHexColorChange(event) {
  const value = event.target.value;

  setHexColor(value);

  if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
    setTextColor("");
  }
}

 return (
  <div className="container">

    <div className="left-column">

      <div className="card">

        <h1>Calculator App</h1>

        <h2>{count}</h2>

        <div className="input-row">

          <input
            type="number"
            placeholder="Enter First Number"
            value={inputValue}
            onChange={handleInputChange}
          />

          <input
            type="number"
            placeholder="Enter Second Number"
            value={inputValue2}
            onChange={handleInputChange2}
          />

        </div>

        <button className="reset" onClick={handleReset}>
          Reset
        </button>

        <div className="button-row">
          <button onClick={handleAddition}>+ Addition</button>
          <button onClick={handleSubtraction}>- Subtraction</button>
        </div>

        <div className="button-row">
          <button onClick={handleMultiply}>* Multiply</button>
          <button onClick={handleDivide}>/ Divide</button>
        </div>
        </div>

              <div className="temperature-card">
                 <h2> Temperature Converter</h2>
                <h3>{temperature.toFixed(2)}°C</h3>
                <p className="temperature-status">
                   {getTemperatureStatus()}
                </p>

                 <div className="temperature-input">
                  <input
                     type="number"
                      min="32"
                      max="212"
                     value={fahrenheit}
                     onChange={handleFahrenheitChange}
/>
                    <span>°F</span> 
                </div>
                <input
                   type="range"
                   min="0"
                   max="100"
                   value={temperature}
                   onChange={handleTemperatureChange}
                />
              </div>
          </div>
        
          <div className="right-column">
          <div className="second-card">
            <h2>Cars</h2>
          <input
              type="text"
              placeholder="Enter Car Name"
              value={newCar}
              onChange={(e) => setNewCar(e.target.value)}
/>
             <button onClick={handleAddCar}>
                     Add 
            </button>

             <button onClick={handleEditCar}>
                     Edit
            </button>

            <button onClick={handleDeleteCar}>
                     Delete 
            </button>

            <p className="selected-car">{selectedCar}</p>

             <input
              type="text"
              placeholder="Search Car"
              value={searchCar}
              onChange={(e) => setSearchCar(e.target.value)}
             />

          <select
             value={selectedCar}
             onChange={handleSelectCar}
>
           <option value="">Select a Car</option>

            {cars.filter((car) => car.includes(searchCar)).map((car, index) => (
           <option key={index} value={car}>
                    {car}
           </option>
   ))}
         </select>
             </div>

             <div className="color-card">

              <h2>Text Color Changer</h2>

              <h3 style={{ color: textColor }}>
                     HELLO Rishith
              </h3>

            <div className="color-boxes">

              {colors.map((color) => (
         <button
             key={color}
             className="color-box"
             style={{ backgroundColor: color }}
             onClick={() => handleColorClick(color)}
         >
      </button>
    ))}

           </div>

           <input
            type="text"
            placeholder="Enter Hex Color"
            value={hexColor}
            onChange={handleHexColorChange}
  />

            </div>
            </div>
          </div>
  );
}

export default Counter;