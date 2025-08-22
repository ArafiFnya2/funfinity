import React from "react";

export default function ProgramCard({ 
  title, 
  highlight, 
  description, 
  bgColor, 
  imageSrc 
}) {
  return (
    <div className={`${bgColor} rounded-lg p-6 w-full md:w-80 shadow-md`}>
      <h3 className="text-4xl mb-3 dark">
        <span className="Caveat font-medium">{title}</span>{" "}
        <br />
        <span className="Caveat font-bold">{highlight}</span>
         {imageSrc && (
          <img
            src={imageSrc}
            alt="Program Icon"
            className="inline-block ml-5 align-middle w-12 h-12 object-contain"
          />
        )}
      </h3>
      <p className="text-sm dark poppins leading-relaxed">{description}</p>
    </div>
  );
}
