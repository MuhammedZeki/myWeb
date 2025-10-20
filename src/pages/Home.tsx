import Header from "../components/header/Header";
import SplitText from "../components/SplitText";
import Img from "../assets/download.png";
import ChromaGrid from "../components/ChromaGrid";
import Squares from "../components/Squares";
import BlurText from "../components/BlurText";
const handleAnimationComplete = () => {
  console.log("All letters have animated!");
};
const items = [
  {
    image: Img,
    title: "Muhammed Zeki ",
    subtitle: "Frontend Developer",
    handle: "@muhammed.codes",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/MuhammedZeki",
  },
];
const Home = () => {
  return (
    <div className="w-full h-screen relative">
      <div className="absolute inset-0 z-0">
        <Squares
          speed={0.1}
          squareSize={50}
          direction="diagonal"
          borderColor="#fff"
          hoverFillColor="#222"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center h-full text-white text-center ">
        <div className="w-[100%]">
          <Header />
          <div
            style={{ margin: "1rem auto", height: "100%" }}
            className="w-[70%]  flex home-inform justify-evenly h-full bg-black/60 backdrop-blur-lg"
          >
            <div
              style={{ paddingTop: "3rem" }}
              className="w-[50%] flex items-center justify-center"
            >
              <ChromaGrid
                className="w-[300px] h-[300px]"
                items={items}
                radius={300}
                damping={0.45}
                fadeOut={0.6}
                ease="power3.out"
              />
            </div>
            <div className="flex items-start fira-code flex-col justify-center gap-1 w-[50%]">
              <div className="homeTitle">
                <SplitText
                  text="Hello, I'm Muhammed Zeki!"
                  className="text-3xl font-semibold text-center"
                  delay={100}
                  duration={0.6}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                  onLetterAnimationComplete={handleAnimationComplete}
                />
              </div>
              <div className="hometext text-left flex flex-col gap-1">
                <BlurText
                  text="Isn't this so cool?!"
                  delay={150}
                  animateBy="words"
                  direction="top"
                  onAnimationComplete={handleAnimationComplete}
                  className="text-xl mb-8"
                />
                A Frontend Developer passionate about creating modern, fast, and
                user-focused web experiences. I work with React.js, Next.js, and
                JavaScript to build clean, responsive, and high-quality
                interfaces. Currently exploring new tools like Cypress to
                enhance testing and performance. 🚀
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
