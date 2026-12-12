import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import DepartmentPage from './components/DepartmentPage';
import SuccessStories from './components/SuccessStories';
import AboutFAQ from './components/AboutFAQ';
import Footer from './components/Footer';
import { departments } from './data/departments';

const DEPARTMENT_PREFIX = '#department/';

const parseDepartmentFromHash = (hash) => {
  if (!hash.startsWith(DEPARTMENT_PREFIX)) return null;
  const slug = hash.slice(DEPARTMENT_PREFIX.length);
  return departments.some((d) => d.id === slug) ? slug : null;
};

function App() {
  const [activeDepartmentId, setActiveDepartmentId] = useState(() =>
    parseDepartmentFromHash(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      const deptId = parseDepartmentFromHash(window.location.hash);
      setActiveDepartmentId(deptId);
      if (deptId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectDepartment = (deptId) => {
    setActiveDepartmentId(deptId);
    window.location.hash = `${DEPARTMENT_PREFIX}${deptId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId) => {
    setActiveDepartmentId(null);
    window.location.hash = `#${sectionId}`;
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const activeDepartment = activeDepartmentId
    ? departments.find((d) => d.id === activeDepartmentId)
    : null;

  return (
    <div className="min-h-screen">
      <Navbar onNavigateSection={handleNavigateSection} />
      {activeDepartment ? (
        <DepartmentPage
          key={activeDepartment.id}
          department={activeDepartment}
          onBack={() => handleNavigateSection('programs')}
          onSelectDepartment={handleSelectDepartment}
        />
      ) : (
        <>
          <Hero onSelectDepartment={handleSelectDepartment} />
          <Programs onSelectDepartment={handleSelectDepartment} />
          <SuccessStories />
          <AboutFAQ />
        </>
      )}
      <Footer onNavigateSection={handleNavigateSection} />
    </div>
  );
}

export default App;
