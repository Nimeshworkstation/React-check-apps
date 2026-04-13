import React from "react";

export default function ColorBar({ handlecolor }) {
  const colors = [
    { name: "red", bg: "bg-red-500" },
    { name: "green", bg: "bg-green-500" },
    { name: "blue", bg: "bg-blue-500" },
    { name: "yellow", bg: "bg-yellow-500" },
    { name: "purple", bg: "bg-purple-500" },
    { name: "pink", bg: "bg-pink-500" },
    { name: "orange", bg: "bg-orange-500" },
    { name: "teal", bg: "bg-teal-500" },
    { name: "indigo", bg: "bg-indigo-500" },
    { name: "gray", bg: "bg-gray-500" },
  ];

  return (
    <div className="bg-gray-300 rounded-4xl mb-2 p-2 text-center justify-end">
      <nav>
        {colors.map((item, index) => {
          return (
            <button
              className={`inline-block  py-1 px-5 text-center ${item.bg} m-1 rounded-2xl text-white`}
              key={index + 6}
              onClick={() => {
                handlecolor(item.bg);
              }}
            >
              {item.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
