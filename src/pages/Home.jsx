import useMeta from '../hooks/useMeta'
import Hero from '../components/home/Hero'
import Welcome from '../components/home/Welcome'
import Statistics from '../components/home/Statistics'
import ResearchHighlights from '../components/home/ResearchHighlights'
import LaboratoryShowcase from '../components/home/LaboratoryShowcase'
import StudentAchievements from '../components/home/StudentAchievements'
import LatestNotices from '../components/home/LatestNotices'
import GalleryPreview from '../components/home/GalleryPreview'
import CTASection from '../components/home/CTASection'

export default function Home() {
  useMeta(
    'Home',
    'Official website of the Discipline of Electronics & Communication Engineering, Khulna University.'
  )

  return (
    <>
      <Hero />
      <div id="welcome">
        <Welcome />
      </div>
      <Statistics />
      <ResearchHighlights />
      <LaboratoryShowcase />
      <StudentAchievements />
      <LatestNotices />
      <GalleryPreview />
      <CTASection />
    </>
  )
}
