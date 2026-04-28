function TimerSection() {
  return (
    <div className="timer-section">   
    

    <div className="bg-black flex flex-col items-center justify-center min-h-screen gap-6">
<h1 className="text-[#009AFA] text-3xl text-center py-10 px-4">The Wait is Almost Over</h1>
      <div className="flex items-center justify-center gap- w-full px-4">

        <div className="flex flex-col items-center flex-1">
          <span className="font-bebas text-white text-8xl tracking-widest leading-none">
            24
          </span>
          <span className="text-gray-500 text-sm tracking-widest uppercase mt-2">
            Days
          </span>
        </div>

        <span className="font-bebas text-white text-8xl leading-none pb-6">:</span>

        <div className="flex flex-col items-center flex-1 text-[#FFFFFFB2]">
          <span className="font-bebas  text-8xl tracking-widest leading-none">
            60
          </span>
          <span className="text-sm tracking-widest uppercase mt-2">
            Hours
          </span>
        </div>

        <span className="font-bebas text-gray-600 text-8xl leading-none pb-6">:</span>

        <div className="flex flex-col items-center flex-1 text-[#FFFFFF4D]">
          <span className="font-bebas  text-8xl tracking-widest leading-none">
            60
          </span>
          <span className=" text-sm tracking-widest uppercase mt-2">
            Minutes
          </span>
        </div>

      </div>

      {/* Button */}
      <button className="bg-[#AFFF41] hover:bg-green-600 text-black px-8 py-2 rounded-full text-base">
        Sign up for Updates
      </button>

    </div>

           
    </div>

  );
}

export default TimerSection;