import React from "react";

function Legal({data}) {
    const {heading, updated, intro, sections} = data
  return (
    <div id="Legal" style={{background: "rgba(240, 236, 254, 0.50)"}} className="min-h-screen py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-4">{heading}</h1>
        <p className="text-center text-gray-600 mb-8">
          Last Updated: {updated}
        </p>
        <p className="text-center text-gray-600 mb-8">
          {intro}
        </p>

        {/* Dynamic Terms Sections */}
        {sections.map((section, index) => (
          <div key={index} className="mb-8">
            {/* Section Title */}
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{section.heading}</h2>
            {/* Section Content */}
            {section.items.map((item, i) => (
              <p key={i} className="text-gray-600 mb-2">
                {item}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Legal;
