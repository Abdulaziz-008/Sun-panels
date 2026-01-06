import "./App.css";
import Navigation from "./components/navigation";
import Photos from "./components/galary";
import About from "./components/about";
import Projects from "./components/projects";
import Work from "./components/work";
import News from "./components/news";
import Questions from "./components/questions";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <div className="container">
        <Navigation />
        <Photos />
        <About />
        <Projects/>
        <Work/>
        <News/>
        <Questions/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
