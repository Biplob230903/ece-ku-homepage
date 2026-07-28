// Sample faculty records — placeholder data structured to match what a
// real faculty database record would look like, so swapping in actual
// department data later is a drop-in replacement rather than a rewrite.
// Photos intentionally omitted (use `initials` for the avatar fallback)
// since no official faculty photos were provided.

import { image } from "framer-motion/client"

export const DESIGNATIONS = [
  'All',
  'Professor',
  'Associate Professor',
  'Assistant Professor',
  'Lecturer',
]

export const FACULTY = [
  {
    id: 'f1',
    name: 'Dr. Mohammad Ismat Kadir',
    initials: 'IK',
    designation: 'Professor',
    isChair: true,
    email: 'ismat.kadir@ece.ku.ac.bd',
    researchInterest: ['Multicarrier systems', 'Space-time coding'],
    education: 'PhD, University of Southampton',
  },
  {
    id: 'f2',
    name: 'Dr. Md. Maniruzzaman',
    initials: 'MZ',
    designation: 'Professor',
    isChair: false,
    email: 'm_m_zaman@ece.ku.ac.bd',
    researchInterest: ['Biomedical Signal/ Image Processing and Analysis', 'Brain Computer/ Machine Interface (BCI/ BMI)'],
    education: 'PhD, Kitami Institute of Technology, Japan',
  },
  {
    id: 'f3',
    name: 'Ms. Sehrish Khan',
    initials: 'SK',
    designation: 'Professor',
    isChair: false,
    email: 'sehrish@ece.ku.ac.bd, pompey_01@yahoo.com',
    researchInterest: [' Wireless Communication', 'Satellite Communication'],
    education: 'PhD, University of Melbourne',
  },
  {
    id: 'f4',
    name: 'Dr. Md. Sohel Mahmud Sher',
    initials: 'SM',
    designation: 'Professor',
    isChair: false,
    email: 'sohelsher@yahoo.com',
    researchInterest: ['Power Electronics', 'Renewable Energy Systems'],
    education: 'Ph.D., Telecommunications, Scuola Superiore Sant’Anna, Pisa, Italy, 2008-2011',
  },
  {
    id: 'f5',
    name: 'S. M. Shamsul Alam',
    initials: 'SA',
    designation: 'Professor',
    isChair: false,
    email: 'alam_ece@yahoo.com',
    researchInterest: ['Application Specific processor (ASP) design ', 'Digital Chip Design'],
    education: 'PhD, Nanyang Technological University',
  },
  {
    id: 'f6',
    name: 'Dr. Abdullah-Al Nahid',
    initials: 'AN',
    designation: 'Professor',
    isChair: false,
    email: 'nahid.ece.ku@gmail.com',
    researchInterest: ['Machine Learning, Big Data, Computer Vision, Artificial Intelligence,', 'Biomedical Signal Processing, Data Classification, Graph Neural Network.'],
    education: 'PhD, Macquarie University, Sydney, Australia.',
  },
  {
    id: 'f7',
    name: 'Dr. Md. Ziaul Amin',
    initials: 'ZA',
    designation: 'Professor',
    isChair: false,
    email: 'ziaul@ece.ku.ac.bd / ziaulece@gmail.com',
    researchInterest: ['Laser Physics', 'Photonics','Fiber Lasers','Fiber Sensors'],
    education: 'PhD, Macquarie University,Australia',
  },
  {
    id: 'f8',
    name: 'Dr. Shakila Naznin',
    initials: 'SN',
    designation: 'Professor',
    isChair: false,
    email: 'shakila.naznin@ku.ac.bd, ratna_kuece@yahoo.com',
    researchInterest: ['Optics and Photonics'],
    education: 'PhD: Electrical and Electronic Engineering, University of Nottingham, UK',
  },
]
