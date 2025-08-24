import Link from "next/link";
import Navbar from "./components/navbar";
import ProgramCard from "./components/ProgramCard";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
<section 
  id="home" 
  className="dark bg-[#F9EDDD] relative overflow-hidden 
             py-12 sm:py-16 md:min-h-screen md:py-0"
>
  <div className="flex flex-col-reverse md:flex-row items-center justify-center md:justify-between px-6 md:px-20 
                  pt-0 md:pt-32 lg:pt-36 text-center md:text-left">
    <div className="max-w-xl flex flex-col justify-center mt-8 md:mt-0">
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold Poppins mb-6">
        Learning is fun when <span className="underline decoration-[#F6D55C]">you're fun</span>
      </h1>
      <p className="Poppins text-sm sm:text-base md:text-lg max-w-md mb-6">
        Funfinity: Unlocking Every Child’s Potential Through Joyful,
        Personalized Learning.
      </p>
      <button className="bg-[#8A2BE2] text-white px-6 sm:px-8 md:px-10 py-2 rounded-full hover:bg-[#892be2cb] transition cursor-pointer">
        Get Started
      </button>
    </div>
    <div className="flex justify-center md:justify-end w-full">
      <img 
        src="./assets/kids1.png" 
        alt="Hero" 
        className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
      />
    </div>
  </div>
</section>
  <section 
  id="about" 
  className="bg-[#F9EDDD] flex flex-col md:flex-row items-center justify-center 
             px-6 md:px-20 py-16 md:min-h-screen relative overflow-hidden"
>
  <div className="w-full md:w-1/2 flex justify-center mb-10 md:mb-0">
    <img
      src="./assets/About Us.png"
      alt="About Us"  
      className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
    />
  </div>
  <div className="w-full md:w-1/2 max-w-lg text-center md:text-left">
    <h3 className="Caveat text-4xl sm:text-5xl mb-3 font-bold text-gray-900">
      About Us
    </h3>
    <h2 className="font-bold Poppins text-xl sm:text-2xl md:text-3xl mb-4 leading-snug text-gray-900">
      Funfinity is a School Company that believes learning should be{" "}
      <span className="underline decoration-[#F6D55C]">fun</span>
    </h2>
    <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
      Exciting, and limitless. With an interactive approach, experienced
      tutors, and creative learning methods, we are here to help students
      of all levels achieve their best. We make learning personal, joyful, 
      and creative—so every child feels confident, inspired, and excited to 
      discover new things every day.
    </p>
  </div>
</section>
      <section id="programs" className="bg-[#F9EDDD] min-h-screen flex flex-col items-center justify-start px-6 md:px-20 pt-16 relative overflow-hidden">
        <h2 className="text-3xl dark poppins mb-12">Our Programs</h2>
        <div className="grid gap-6 md:grid-cols-3 justify-items-center">
          <ProgramCard
            title="Learn with"
            highlight="Games"
            description="Learn while playing! Each concept is taught through interactive games like quick quizzes, educational puzzles, and board games created by the Funfinity team."
            bgColor="bg-[#FF9CB5]"
            imageSrc="/assets/Layer1.png"
          />

          <ProgramCard
            title="Interactive"
            highlight="Story Class"
            description="Learn through engaging stories and visuals like comics, short videos, and roleplays. Perfect for children who enjoy visuals and narrative."
            bgColor="bg-[#00A8E1]"
            imageSrc="/assets/Layer2.png"
          />

          <ProgramCard
            title="Talk It"
            highlight="Out!"
            description="A program of group discussions, informal debates, and creative presentations. Students are encouraged to speak up, express their opinions, and explain their ideas."
            bgColor="bg-[#77D024]"
            imageSrc="/assets/Layer3.png"
          />

          <ProgramCard
            title="Creative Notes"
            highlight="Lab"
            description="This class teaches you how to create cool notes using mind mapping techniques, doodle notes, and colorful art. Perfect for both visual and kinesthetic learners."
            bgColor="bg-[#3CAEA3]"
            imageSrc="/assets/Layer4.png"
          />

          <ProgramCard
            title="Fun Challenge"
            highlight="Day"
            description="Every weekend, students participate in exciting challenges like 'Guess the Formula Style,' 'Math Battle,' or 'Puzzle Race.' There are points, leaderboards, and prizes."
            bgColor="bg-[#E1706E]"
            imageSrc="/assets/Layer5.png"
          />
        <div className="flex justify-center mt-8">
        <img src="/assets/smile.png" alt="Smile" className="w-60 h-60 object-contain" />
        </div>
        </div>
      </section>
      <section 
  id="gallery" 
  className="bg-[#F9EDDD] min-h-screen flex flex-col items-center justify-start px-6 md:px-20 pt-16 relative overflow-hidden"
>
  <h2 className="text-3xl dark poppins mb-3">School Gallery</h2>
  <h2 className="text-3xl dark Caveat font-bold mb-3">
    Explore the fun of learning at Funfinity!
  </h2>
  <h2 className="text-sm dark poppins text-center md:text-left">
    Welcome to a place where learning becomes fun memories! Here you can 
    see clips of fun moments with friends and tutors in class.
  </h2>
  <div className="flex flex-col md:flex-row gap-6 justify-center mt-8">
    <img 
      src="/assets/gallery1.png" 
      alt="Gallery 1" 
      className="w-full md:w-80 h-60 object-cover rounded-lg shadow" 
    />
    <img 
      src="/assets/gallery2.png" 
      alt="Gallery 2" 
      className="w-full md:w-80 h-60 object-cover rounded-lg shadow" 
    />
    <img 
      src="/assets/gallery3.png" 
      alt="Gallery 3" 
      className="w-full md:w-80 h-60 object-cover rounded-lg shadow" 
    />
  </div>
  <div
    className="w-full mt-12 rounded-lg bg-cover md:bg-contain bg-no-repeat bg-center 
               p-6 md:p-10 text-center relative min-h-[350px] md:min-h-[400px] 
               flex flex-col justify-center items-center"
    style={{ backgroundImage: "url('/assets/Map.png')" }}
  >
    <h2 className="text-2xl md:text-6xl Caveat font-bold text-[#F9EDDD] mb-2">
      Learn at funfinity now!
    </h2>
    <p className="text-[#F9EDDD] mb-6 poppins">
      Sign up your kids to a fun and safe space for your children
    </p>
    <button className="bg-[#F9EDDD] text-black px-8 py-3 rounded-full hover:bg-[#f0e1d2] cursor-pointer transition">
      Send a quick email
    </button>
  </div>
</section>

  <Footer />

    </>
  );
}
