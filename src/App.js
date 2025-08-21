import './App.css';
import Navbar from './Compotents/Navbar';
import Hero from './Compotents/Hero';
import Card from './Compotents/Card';
import Card2 from './Compotents/Card2';
import Page from './Compotents/Page';
import Card3 from './Compotents/Card3';
import Page2 from './Pages/Page2';
import Card4 from './Compotents/Card4';
import Card5 from './Compotents/Card5';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Page3 from './Pages/Page3';
// ✅ Home Component (sirf homepage content)
function Home() {
  return (
    <>
      <Hero />
      <Card />
      <Card2 />
      <Page />
      <Card3 />
      <Card4 />
      <Card5 />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />   {/* Navbar har page par common rahega */}

      <Routes>
        <Route path="/" element={<Home />} />      {/* Homepage */}
        <Route path="/page2" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />{/* Sirf Page2 */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;





