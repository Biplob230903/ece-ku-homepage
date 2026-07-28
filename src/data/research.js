import { Radio, Cpu, Activity, Wifi, Zap, Satellite } from 'lucide-react'

export const RESEARCH_AREAS = [
  {
    id: 'r1',
    title: 'Wireless Communication & Networks',
    icon: Wifi,
    description:
      'Next-generation wireless systems, 5G/6G networks, and spectrum-efficient communication techniques.',
  },
  {
    id: 'r2',
    title: 'VLSI & Embedded Systems',
    icon: Cpu,
    description:
      'Digital IC design, FPGA-based prototyping, and low-power embedded system architectures.',
  },
  {
    id: 'r3',
    title: 'Signal Processing & AI',
    icon: Activity,
    description:
      'Biomedical signal analysis, machine learning applications, and intelligent signal processing systems.',
  },
  {
    id: 'r4',
    title: 'Antenna & RF Engineering',
    icon: Radio,
    description:
      'Antenna design, microwave circuits, and RF front-end systems for modern communication devices.',
  },
  {
    id: 'r5',
    title: 'Power Electronics & Renewable Energy',
    icon: Zap,
    description:
      'Power converter design, smart grid integration, and renewable energy conversion systems.',
  },
  {
    id: 'r6',
    title: 'Optical & Satellite Communication',
    icon: Satellite,
    description:
      'Fiber-optic communication systems, photonics, and satellite-based communication technologies.',
  },
]

export const PUBLICATIONS = [
  {
    id: 'p1',
    title: 'Energy-Efficient Beamforming for Massive MIMO Systems in 5G Networks',
    authors: 'R. Karim, S. Yasmin',
    venue: 'IEEE Transactions on Wireless Communications',
    year: 2026,
    type: 'Journal',
  },
  {
    id: 'p2',
    title: 'A Low-Power FPGA Architecture for Real-Time ECG Signal Classification',
    authors: 'I. Hossain, N. Jahan',
    venue: 'International Conference on Electrical & Computer Engineering (ICECE)',
    year: 2025,
    type: 'Conference',
  },
  {
    id: 'p3',
    title: 'Compact Dual-Band Microstrip Antenna for IoT Applications',
    authors: 'F. Akter, M. R. Karim',
    venue: 'IET Microwaves, Antennas & Propagation',
    year: 2025,
    type: 'Journal',
  },
  {
    id: 'p4',
    title: 'Machine Learning-Based Fault Detection in Grid-Connected Solar Inverters',
    authors: 'T. Ahmed, R. Karim',
    venue: 'IEEE Access',
    year: 2025,
    type: 'Journal',
  },
  {
    id: 'p5',
    title: 'Performance Analysis of Free-Space Optical Links Under Atmospheric Turbulence',
    authors: 'S. Islam, F. Akter',
    venue: 'International Conference on Innovation in Engineering and Technology (ICIET)',
    year: 2024,
    type: 'Conference',
  },
  {
    id: 'p6',
    title: 'A Survey on Deep Learning Approaches for Biomedical Signal Processing',
    authors: 'S. Yasmin, N. Jahan',
    venue: 'Biomedical Signal Processing and Control',
    year: 2024,
    type: 'Journal',
  },
]

export const PROJECTS = [
  {
    id: 'proj1',
    title: 'Smart Grid Monitoring System Using IoT Sensors',
    lead: 'Md. Tanvir Ahmed',
    status: 'Ongoing',
    summary:
      'Developing a low-cost IoT-based monitoring system for real-time smart grid fault detection and power quality analysis.',
  },
  {
    id: 'proj2',
    title: 'Low-Cost ECG Monitoring Device for Rural Healthcare',
    lead: 'Dr. Sultana Yasmin',
    status: 'Ongoing',
    summary:
      'A portable, affordable ECG monitoring device aimed at improving access to cardiac diagnostics in underserved communities.',
  },
  {
    id: 'proj3',
    title: 'FPGA-Based Real-Time Object Detection System',
    lead: 'Dr. Imran Hossain',
    status: 'Completed',
    summary:
      'An FPGA-accelerated computer vision pipeline for real-time object detection, awarded 2nd Prize at the IEB Project Competition 2026.',
  },
]
