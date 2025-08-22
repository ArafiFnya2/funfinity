import Link from "next/link";
import Navbar from "./components/navbar";
import ProgramCard from "./components/ProgramCard";

export default function Home() {
  return (
    <>
      <section className="dark bg-[#F9EDDD] min-h-screen relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between px-6 md:px-20 pt-32 md:pt-50 text-center md:text-left">
          <div className="max-w-xl">
            <h1 className="text-6xl max-w-100 Poppins mb-9">
              Learning Made fun & Enganging!
            </h1>
            <p className="Poppins text-base md:text-lg max-w-md mb-6">
              Funfinity: Unlocking Every Child’s Potential Through Joyful,
              Personalized Learning.
            </p>
            <button className="bg-[#8A2BE2] text-white px-35 py-2 rounded-full hover:bg-[#892be2cb] transition cursor-pointer">
              Get Started
            </button>
          </div>
          <div className="-my-30">
            <img src="./assets/kids1.png" alt="Hero" className="w-150" />
          </div>
        </div>
      </section>
      <section className="bg-[#F9EDDD] min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-16 relative overflow-hidden">
        <div className="w-full md:w-1/2 mb-10 md:mb-0">
          <img
            src="./assets/About Us.png"
            alt="About Us"
            className="max-w-md"
          />
        </div>
        <div className="w-full md:w-1/2 max-w-lg text-center md:text-left">
          <h3 className="Caveat text-5xl mb-3 dark font-bold">About Us</h3>
          <h2 className="font-bold poppins text-2xl md:text-3xl dark mb-4 leading-snug">
            Funfinity is a School Company that believes learning should be{" "}
            <span className="underline decoration-[#F6D55C]">fun</span>
          </h2>
          <p className="text-gray-700 mb-6">
            exciting, and limitless. With an interactive approach, experienced
            tutors, and creative learning methods, we are here to help students
            of all levels achieve their best.
          </p>
          <button className="bg-[#8A2BE2] text-white px-35 py-2 rounded-full hover:bg-[#892be2cb] transition cursor-pointer">
            Read More
          </button>
        </div>
      </section>
      <section className="bg-[#F9EDDD] min-h-screen flex flex-col items-center justify-start px-6 md:px-20 pt-16 relative overflow-hidden">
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
        <section className="bg-[#F9EDDD] min-h-screen flex flex-col items-center justify-start px-6 md:px-20 pt-16 relative overflow-hidden">
        <h2 className="text-3xl dark poppins mb-3">School Gallery</h2>
          <h2 className="text-3xl dark Caveat font-bold mb-3">Explore the fun of learning at Funfinity!</h2>
          <h2 className="text-sm dark poppins ">Welcome to a place where learning becomes fun memories! Here you can see clips of fun moments with friends and tutors in class.</h2>
        </section>
    </>
  );
}
