import ArchitectureExplorer from '@/components/ArchitectureExplorer';
import profile from './Profile.module.css';

export default function EngineeringSection() {
  return (
    <div className={profile.section}>
      <div className="orbit-width">
        <p className={profile.label}>Engineering</p>
        <h2 className={profile.title}>Inside the application<span>.</span></h2>
        <p className={profile.copy}>Pick a project, follow a request from the interface to the database, or explore how the records relate.</p>
        <ArchitectureExplorer />
      </div>
    </div>
  );
}
