import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Legal } from "./pages/Legal";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Performance = lazy(() => import("./pages/Performance.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const Article = lazy(() => import("./pages/Article.jsx"));
const Testimonials = lazy(() => import("./pages/Testimonials.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="performance" element={<Performance />} />
          <Route path="education" element={<Education />} />
          <Route path="education/:slug" element={<Article />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal id="privacy" />} />
          <Route path="terms" element={<Legal id="terms" />} />
          <Route path="risk" element={<Legal id="risk" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
