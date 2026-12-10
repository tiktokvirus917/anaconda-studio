import {useEffect, useState} from 'react';
import {About} from './components/About';
import {Contact} from './components/Contact';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {OfficialPartners} from './components/OfficialPartners';
import {Portfolio} from './components/Portfolio';
import {ProjectLightboxModal} from './components/ProjectLightboxModal';
import {ServicesAndApproach} from './components/ServicesAndApproach';
import {StudioIntro} from './components/StudioIntro';
import {
  PortfolioProject,
  TikTokProfileData,
  VERIFIED_PROFILE_FALLBACK,
} from './data/portfolio';

export default function App() {
  const [profile, setProfile] = useState<TikTokProfileData>(
    VERIFIED_PROFILE_FALLBACK
  );
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loadingWorks, setLoadingWorks] = useState(true);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/tiktok/videos')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            profile?: TikTokProfileData;
            videos?: PortfolioProject[];
          } | null
        ) => {
          if (!active || !data) return;
          if (data.profile?.uniqueId) {
            setProfile(data.profile);
          }
          if (Array.isArray(data.videos)) {
            setProjects(data.videos);
          }
        }
      )
      .catch(() => {
        // Retain fallback profile if offline
      })
      .finally(() => {
        if (active) {
          setLoadingWorks(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <StudioIntro />
      <Navbar />

      <main>
        <Hero profile={profile} />
        <About />
        <Portfolio
          projects={projects}
          totalVideoCount={profile.videoCount}
          loading={loadingWorks}
          onSelectProject={setSelectedProject}
        />
        <ServicesAndApproach />
        <Contact />
        <OfficialPartners />
      </main>

      <Footer />

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
