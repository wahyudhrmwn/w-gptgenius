import React from "react";

const TourInfo = ({ tour }) => {
  const { title, description, stops } = tour;
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4">
        {title}
      </h1>
      <p className="leading-relaxed sm:leading-loose mb-6 text-sm sm:text-base">
        {description}
      </p>
      <ul>
        {stops.map((stop) => {
          return (
            <li
              key={stop}
              className="mb-3 sm:mb-4 bg-base-100 p-3 sm:p-4 rounded-xl"
            >
              <p className="text-sm sm:text-base">{stop}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TourInfo;
