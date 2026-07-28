import auditorium from '../assets/images/hero/hero-01-auditorium.jpg'
import culturalEvent from '../assets/images/hero/hero-04-cultural-event.jpg'
import awardCeremony from '../assets/images/hero/hero-02-award-ceremony.jpg'
import awardTeam from '../assets/images/hero/hero-03-award-team.jpg'

// Real ECE Discipline photography — no stock/placeholder imagery.
// Exactly the 4 images uploaded for the Hero Section, in upload order.
// `focal` sets object-position per image so the most important part of
// each photo (faces, award plaque) stays visible at any viewport ratio.
export const HERO_SLIDES = [
  {
    id: 'auditorium',
    image: auditorium,
    alt: 'Faculty and students of the ECE Discipline gathered in the departmental auditorium for a departmental event',
    focal: 'center 30%',
  },
  {
    id: 'cultural-event',
    image: culturalEvent,
    alt: 'ECE students and faculty taking part in a departmental cultural procession',
    focal: 'center 35%',
  },
  {
    id: 'award-ceremony',
    image: awardCeremony,
    alt: 'ECE faculty and students celebrating a 2nd Prize win at the IEB Project Competition 2026',
    focal: 'center 25%',
  },
  {
    id: 'award-team',
    image: awardTeam,
    alt: 'The award-winning ECE student project team posing with their prize plaque',
    focal: 'center 20%',
  },
]
