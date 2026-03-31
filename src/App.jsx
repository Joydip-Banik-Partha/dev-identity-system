import Layout from "./layout/Layout";
import About from "./sections/About";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills/>
      <Projects/> 
    </Layout>
  )
}