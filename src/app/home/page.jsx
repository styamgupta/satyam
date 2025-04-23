'use client';
import { useEffect, useState } from "react";
import { toast } from 'react-toastify';
import { evaluate } from "mathjs";
import 'react-toastify/dist/ReactToastify.css';
import Head from "next/head";
import { useSelector, useDispatch } from "react-redux";
import { fetchUser } from '../../redux/user/userdata'


export default function Calculator() {
  const [display, setDisplay] = useState("0");

const dispatch = useDispatch();
const user = useSelector((state)=>state.user)

useEffect(()=>{
  if(user.status==="idle"){
    dispatch(fetchUser())
  }
},[dispatch,user.status])

  const handleButtonClick = (value) => {
    if (value === "C") {
      setDisplay("0");
    } else if (value === "=") {
      try {
        setDisplay(evaluate(display).toString());
      } catch {
        setDisplay("Error");
        toast.error("Invalid Expression");
      }
    } else if (value === ".") {
      if (display.includes(".")) return; // Prevent multiple decimals
      setDisplay((prev) => prev + ".");
    } else {
      setDisplay((prev) => (prev === "0" || prev === "Error" ? value : prev + value));
    }
  };

  const handleClick = async (type) => {
    const isNumber = /^-?\d+(\.\d+)?$/.test(display); // Updated regex for negatives/decimals

    if (!isNumber) {
      toast.error("Please enter a valid number before submitting.");
      return;
    }
    const amountNumber = parseFloat(display); // Supports decimals
    if (!user.email) {
      toast.error("User email not found. Please log in.");
      return;
    }
    try {
      const response = await fetch('/api/senddata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, amount: amountNumber, email:user.email }),
      });

      if (response.ok) {
        if (type === "In") {

          toast.success(`Amount ${amountNumber} "deposited" successfully!`);
        } else {
          toast.warn(`Amount ${amountNumber} "withdrawn" successfully!`);

        }
        setDisplay("0");
      } else {
        const errorData = await response.json();
        toast.error(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Something went wrong:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Calculator | Manage Deposits and Withdrawals</title>
        <meta name="description" content="A simple calculator for managing deposits and withdrawals. Enter amounts and calculate your balance easily!" />
        <meta name="keywords" content="calculator, deposit, withdrawal, manage balance, math calculator, web calculator" />
        <meta name="author" content="Satyam" />
        <meta property="og:title" content="Calculator | Manage Deposits and Withdrawals" />
        <meta property="og:description" content="Use this calculator to manage deposits and withdrawals with ease. Enter the amounts and calculate your balance." />
        <meta property="og:url" content="https://inventory-amber-iota.vercel.app/home" /> {/* Replace with your URL */}
      </Head>
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="w-80 bg-black text-white shadow-lg rounded-lg p-4">
          <div className="mb-4 text-white text-right text-2xl font-mono bg-gray-950-200 p-4 rounded">
            {display}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["C", "/", "*", "-"].map((btn) => (
              <button key={btn} onClick={() => handleButtonClick(btn)} className="bg-blue-500 text-white p-4 rounded font-bold">
                {btn}
              </button>
            ))}

            {["7", "8", "9", "+"].map((btn) => (
              <button key={btn} onClick={() => handleButtonClick(btn)} className="bg-gray-300 text-black p-4 rounded font-bold">
                {btn}
              </button>
            ))}

            {["4", "5", "6", "="].map((btn) => (
              <button key={btn} onClick={() => handleButtonClick(btn)} className={`p-4 rounded font-bold ${btn === "=" ? "bg-green-500 text-white" : "bg-gray-300 text-black"}`}>
                {btn}
              </button>
            ))}

            {["1", "2", "3", "In"].map((btn) => (
              <button key={btn} onClick={() => btn === "In" ? handleClick("In") : handleButtonClick(btn)} className={`p-4 rounded font-bold ${btn === "In" ? "bg-green-300 text-black" : "bg-gray-300 text-black"}`}>
                {btn}
              </button>
            ))}

            <button onClick={() => handleButtonClick("0")} className="col-span-2 bg-gray-300 text-black p-4 rounded font-bold">
              0
            </button>
            <button onClick={() => handleButtonClick(".")} className="bg-gray-300 text-black p-4 rounded font-bold">
              .
            </button>
            <button onClick={() => handleClick("Out")} className="bg-red-300 text-black p-4 rounded font-bold">
              Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
