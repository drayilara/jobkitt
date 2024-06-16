import React from "react";

const CareerForm = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-2">
          A bit about more about your career
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Tell us about your professional details.
        </p>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="industry"
          >
            Industry
          </label>
          <select
            id="industry"
            className="block appearance-none w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option>e.g Fashion...</option>
          </select>
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="education"
          >
            Education Level
          </label>
          <select
            id="education"
            className="block appearance-none w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option>e.g Diploma...</option>
          </select>
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="skills"
          >
            Skills
          </label>
          <div className="flex items-center">
            <input
              type="text"
              id="skills"
              placeholder="UI design"
              className="block w-full bg-gray-100 border border-gray-300 rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none"
              disabled
            />
            <button className="ml-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-md">
              Add more +
            </button>
          </div>
        </div>

        <div className="flex justify-between">
          <button className="w-full py-2 bg-blue-500 text-white font-bold rounded-md mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Next
          </button>
          <button className="w-full py-2 bg-gray-200 text-gray-600 font-bold rounded-md ml-2 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2">
            Skip, for now
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          We use these data to provide a more personalized experience for you.{" "}
          <a href="#" className="text-blue-500">
            Click here
          </a>{" "}
          to learn more.
        </p>
      </div>
    </div>
  );
};

export default CareerForm;
