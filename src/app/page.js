
'use client'
import { useState } from "react";
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';
export default function Calculator() {
  const [display, setDisplay] = useState("0");

  // Function to handle button clicks
  const handleButtonClick = (value) => {

    if (value === "C") {
      setDisplay("0"); // Clear the display
    } else if (value === "=") {
      try {
        // Evaluate the expression
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("Error"); 
        toast.error("Invalid Expression");
        // Handle invalid expressions
      }
    } else {
      // Append value to the display
      setDisplay((prev) =>
        prev === "0" || prev === "Error" ? value : prev + value
      );
    }
  };


  const handlecash = async (type) => {
    const isNumber = /^[0-9]+$/.test(display);
    if (isNumber) {
      const amountNumber = parseInt(display);

      try {
        const response = await fetch('/api/senddata', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type,
            amount: amountNumber,
          }),
        });

        if (response.ok) {
          const result = await response.json();
          console.log('Data saved:');
          toast.success(`Amount ${amountNumber} ${type === "In" ? "deposited" : "withdrawn"} successfully!`);

          // Optionally, reset the form or provide feedback to the user
        } else {
          const errorData = await response.json();
          console.error('Error:', errorData.error);
          toast.error(`Error: ${errorData.error}`);

        }
      } catch (error) {
        console.log("something wrong in frontend", error)
        toast.error("An error occurred. Please try again.");

      }
    } else {
      alert("Screen value Not to be store")
      toast.error("value must be a valid number.");

    }
  }

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-80 bg-white shadow-lg rounded-lg p-4">
        {/* Display */}
        <div className="mb-4 text-black text-right text-2xl font-mono bg-gray-200 p-4 rounded">
          {display}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <button
            onClick={() => handleButtonClick("C")}
            className="bg-red-500 text-white p-4 rounded font-bold">

            C
          </button>
          <button
            onClick={() => handleButtonClick("/")}
            className="bg-blue-500 text-white p-4 rounded font-bold"
          >
            /
          </button>
          <button
            onClick={() => handleButtonClick("*")}
            className="bg-blue-500 text-white p-4 rounded font-bold"
          >
            *
          </button>
          <button
            onClick={() => handleButtonClick("-")}
            className="bg-blue-500 text-white p-4 rounded font-bold"
          >
            -
          </button>

          {/* Row 2 */}
          <button
            onClick={() => handleButtonClick("7")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            7
          </button>
          <button
            onClick={() => handleButtonClick("8")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            8
          </button>
          <button
            onClick={() => handleButtonClick("9")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            9
          </button>
          <button
            onClick={() => handleButtonClick("+")}
            className="bg-blue-500 text-white p-4 rounded font-bold"
          >
            +
          </button>

          {/* Row 3 */}
          <button
            onClick={() => handleButtonClick("4")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            4
          </button>
          <button
            onClick={() => handleButtonClick("5")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            5
          </button>
          <button
            onClick={() => handleButtonClick("6")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            6
          </button>
          <button
            onClick={() => handleButtonClick("=")}
            className="bg-green-500 text-white p-4 rounded font-bold"
          >
            =
          </button>

          {/* Row 4 */}
          <button
            onClick={() => handleButtonClick("1")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            1
          </button>
          <button
            onClick={() => handleButtonClick("2")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            2
          </button>
          <button
            onClick={() => handleButtonClick("3")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            3
          </button>
          <button
            onClick={() => { handlecash("In") }}
            className="bg-green-300 text-black p-4 rounded font-bold"
          >
            In
          </button>
          <button
            onClick={() => handleButtonClick("0")}
            className="col-span-2 bg-gray-300 text-black p-4 rounded font-bold"
          >
            0
          </button>
          <button
            onClick={() => handleButtonClick(".")}
            className="bg-gray-300 text-black p-4 rounded font-bold"
          >
            .
          </button>
          <button
            onClick={() => { handlecash("Out") }}
            className="bg-red-300 text-black p-4 rounded font-bold"
          >
            Out
          </button>
        </div>
      </div>
    </div>
    <ToastContainer /> {/* Add the ToastContainer */}

    </>
  );
};




   