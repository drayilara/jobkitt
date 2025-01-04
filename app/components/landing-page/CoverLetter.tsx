function ComingSoon({height ="screen", bg="#FAFAF9"}) {
  return (
    <div className={`flex flex-col items-center justify-center h-[${height}] bg-[${bg}] lg:p-[120px] px-[20px] py-[120px]`}>
      {/* Heading */}
      <div className="max-w-[900px] text-center  space-y-[12px]">
        <h1 className="text-3xl md:text-[40px] font-[600] text-[#413A57]">
          COMING SOON!
        </h1>

        {/* Subheading */}
        <p className="text-center text-gray-600 mb-8 px-4">
          Generate personalized, job-specific cover letters that align with your
          resume, highlight your strengths, and enhance your application with a
          cohesive, professional touch.
        </p>
      </div>

      {/* CTA Button */}
      {/* <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition">
        CTA
      </button> */}

      {/* Illustration */}
      <div className="mt-12">
        <div className="relative w-52 h-52 md:w-72 md:h-72 flex items-center justify-center">
          {/* Image */}
          <img
            src="/assets/icons/cover-letter-coming-soon.svg"
            alt="Coming Soon"
          />
        </div>
      </div>
    </div>
  );
}

export default ComingSoon;
