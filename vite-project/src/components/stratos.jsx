import Players from '../assets/Players.png';
import Fans from '../assets/Fans.png';
import Clubs from '../assets/Clubs.png';
function Stratos() {

    return(
<>
<div className="stratos">
<h1 className="text-3xl text-white justify-center text-center mb-8">The Stratos Story</h1>
<div className="stratos-container">
    <div className="stratos-section">
    <img className="stratos-image" src={Players} alt="Players" />
    <h2>For Players</h2>
    <p>Every player starts with a dream from dusty pitches to late-night <br />training,hoping
     to be seen.Too often their journey ends early,not from <br />lack of talent,but lack of 
     opportunity</p>
</div>
<div className="stratos-sections">
    <h2 className="text-[#009AFA] text-xl ">For fans</h2>
    <p className="text-[#FFFFFFB2]">Every fan knows the feeling,watching from the stands or the screens, <br />wishing they could do more
    than clap,shout,and hope their heroes <br />rise</p>
    <img className="stratos-image" src={Fans} alt="Fans" />
</div>
<div className="stratos-section">
    <img className="stratos-image" src={Clubs} alt="Clubs" />
    <h2>For Clubs</h2>
    <p>And every club,no matter how big or small is searching for the next <br />star.
    But in a world flooded with noise,how do you find the real ones?</p>
</div>
</div>
<p className="stratos-story"><span className="text-white">Stratos connects these worlds,</span>We give players the stage to shine,fans the <br />
power to fuel futures,and clubs the clarity to discover greatness.
</p>
</div>
</>
    );
}
export default Stratos;