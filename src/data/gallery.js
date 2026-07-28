import auditorium from '../assets/images/hero/hero-01-auditorium.jpg'
import awardCeremony from '../assets/images/hero/hero-02-award-ceremony.jpg'
import awardTeam from '../assets/images/hero/hero-03-award-team.jpg'
import culturalEvent from '../assets/images/hero/hero-04-cultural-event.jpg'
import labBench from '../assets/images/hero/hero-05-lab-bench.jpg'
import labEquipment from '../assets/images/hero/hero-06-lab-equipment.jpg'

// Every image here is a real, previously-uploaded ECE Discipline photo —
// no stock photography. This is a small starting set (6 photos); add more
// entries in this same shape as new department photos become available.
export const GALLERY_CATEGORIES = ['All', 'Events', 'Achievements', 'Laboratory']

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    src: auditorium,
    category: 'Events',
    caption: 'Departmental event in the ECE auditorium',
    span: 'tall',
  },
  {
    id: 'g2',
    src: awardCeremony,
    category: 'Achievements',
    caption: 'IEB Project Competition 2026 — award ceremony',
    span: 'wide',
  },
  {
    id: 'g3',
    src: awardTeam,
    category: 'Achievements',
    caption: 'Award-winning student project team',
    span: 'normal',
  },
  {
    id: 'g4',
    src: culturalEvent,
    category: 'Events',
    caption: 'Departmental cultural program',
    span: 'normal',
  },
  {
    id: 'g5',
    src: labBench,
    category: 'Laboratory',
    caption: 'Students conducting a measurement experiment',
    span: 'normal',
  },
  {
    id: 'g6',
    src: labEquipment,
    category: 'Laboratory',
    caption: 'Communication engineering laboratory equipment',
    span: 'tall',
  },
]
