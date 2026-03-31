import Layout from "./layout/Layout";
import Hero from "./sections/Hero";
import Dashboard from "./sections/Dashboard";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";

export default function App() {
  return (
    <Layout>
      <Hero />
      <Dashboard />
      <About />
      <Skills />
      <Projects />
    </Layout>
  )
}