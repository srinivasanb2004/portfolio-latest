import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import CursorEffects from '../CursorEffects';
import NeuralOrb from '../NeuralOrb';
import { AskAI, MotionControl } from '../HeroControls';

export default function HeroSection() {
  return (
    <div className="orbit-width intro">
      <div className="intro-grid">
        <div className="intro-text">
          <p className="availability"><span />Available for opportunities</p>
          <h1>Srinivasan B<span>.</span></h1>
          <p className="intro-role">Full Stack &amp; AI Developer</p>
          <p className="intro-summary">I build web apps for digital gold platforms and use AI to turn receipts and documents into structured data.</p>
          <div className="intro-actions">
            <a href="#projects">Explore my work <ArrowUpRight size={18} /></a>
            <a href="/Srinivasan_Resume.pdf" download>Resume <Download size={16} /></a>
            <AskAI />
          </div>
          <div className="intro-social">
            <a href="https://github.com/Srinivasanb2004" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/srinivasan2004/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
            <span><MapPin size={15} /> Coimbatore, India</span>
          </div>
        </div>
        <NeuralOrb />
      </div>
      <div className="intro-base">
        <a href="#about"><ArrowDown size={16} /> Scroll to explore</a>
        <MotionControl />
        <CursorEffects />
      </div>
    </div>
  );
}
