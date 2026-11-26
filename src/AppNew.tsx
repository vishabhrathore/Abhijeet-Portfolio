import { ThemeProvider } from "./components/ThemeContext";
import { Navbar } from "./components/Navbar";
import { About, Awards, EducationTraining, Experience, Hero, Skills } from "./components/Sections";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Awards />
          <EducationTraining />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
