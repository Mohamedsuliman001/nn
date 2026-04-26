/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutDepartments from './components/AboutDepartments';
import StudyPlan from './components/StudyPlan';
import MultimediaShowcase from './components/MultimediaShowcase';
import Comparison from './components/Comparison';
import Careers from './components/Careers';
import Importance from './components/Importance';
import Quiz from './components/Quiz';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-blue-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AboutDepartments />
        <StudyPlan />
        <MultimediaShowcase />
        <Comparison />
        <Careers />
        <Importance />
        <Quiz />
      </main>
      <Footer />
    </div>
  );
}

