import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState("");
  const [task, settask] = useState([]);

  const submitHandler = (e) => {
    const copytask = [...task];
    copytask.push({ title, details });
    settask(copytask);
    e.preventDefault();
    settitle("");
    setdetails("");
  };


  const deleteNote = (e) => {
    console.log(e);
    const copytask = [...task];
    copytask.splice(e,1);
    settask(copytask);
  }

  return (
    <div className="lg:flex">
      <form className="p-10 flex w-full items-start flex-col gap-2 lg:w-1/2">
        <h1>Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="border border-white-800 p-2 w-full"
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        ></input>

        <textarea
          type="text"
          placeholder="Enter Details"
          className="border border-white-800 p-2 w-full"
          value={details}
          onChange={(e) => {
            setdetails(e.target.value);
          }}
        ></textarea>

        <button
          className="bg-amber-50 text-[#425af6] font-bold p-1 w-full"
          onClick={(e) => {
            submitHandler(e);
          }}
        >
          Add Note
        </button>
      </form>
      <div className="p-10 lg:w-1/2">
        <h1 className="text-xl font-bold">Your Notes</h1>

        <div
          className="flex flex-wrap py-5 gap-10  overflow-y-auto h-[700px]"
          id="scroll"
        >
          {task.map((e, index) => {
            return (
              <div key={index} className="flex justify-between flex-col items-start relative h-50 w-40 rounded-2xl bg-[url('https://i.pinimg.com/736x/38/df/6f/38df6f5551f254e11c3d83dd78fa2211.jpg')] bg-cover py-7">
                <div>
                  <h2 className="text-[#000000] p-2 font-bold capitalize">{e.title}</h2>
                  <h2 className="text-[#2a292db9] p-2 font-bold capitalize">{e.details}</h2>
                </div>
                <div className="flex items-center justify-center w-full">
                  <h4  key={index} onClick={() =>{deleteNote(index)}}className="p-2 bg-red-500 text-white w-35 mt-7 text-center rounded-2xl cursor-pointer active:scale-80">Delete</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
