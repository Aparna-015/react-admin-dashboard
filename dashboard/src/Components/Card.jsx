import React from "react";

const Card = ({ icon, title, value }) => {
  return (
    <div className="bg-white flex  justify-center p-4 w-full space-x-4 rounded-md shadow-md">
      <div className="mt-2"> {icon}</div>
      <div>
        <h1 className="text-xl">{title}</h1>
        <p>{value} </p>
      </div>  
    </div>
  );
};

export default Card;
