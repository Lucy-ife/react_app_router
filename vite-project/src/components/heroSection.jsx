import thePitch from '../assets/the pitch.png';
function HeroSection(){
    return(
        <>
        <div className="section-hero"
        style={{ backgroundImage: `url(${thePitch})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>

            <div className="flex flex-col items-center justify-center  text-center ff-classic flow-vertical ">
                <h1 className="text-4xl text-[#B8FF56]  mt-4">The Pitch is Set </h1>
        <h1 className="text-4xl text-[#F9FFF2] text-spacing-2 ">The Game is About to Begin </h1>
        <p className="text-[#FFFFFFB2] text-small">Join the movement in the fans-driven football community that connects fans,<br />
        undiscovered talents and clubs worldwide.</p>
            </div>
            <div className="flex flex-col  py-18 mt-50 items-center justify-center">
                <input className=" bg-[#F9FFF21A]  border border-gray-300 rounded w-[300px] h-[41px]" type="text" placeholder="Enter email address" />
                <span className="text-[#FFFFFF] text-[14px] ">In which category do you fall</span>
                <div className="flex gap-4 mt-2 items-center justify-center">
                  <span className="border border-gray-300 rounded-2xl px-4 py-2">Fans</span>
                  <span className="border border-gray-300 rounded-2xl px-4 py-2">Players</span>
                  <span className="border border-gray-300 rounded-2xl px-4 py-2">Clubs</span>
             </div>
                     <button className="bg-[#AFFF41] text-black px-4 py-2 rounded-3xl mt-6">Join Waitlist</button>
          </div>
        </div>
        </>
    );
}
export default HeroSection;