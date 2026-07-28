import labBench from '../assets/images/hero/hero-05-lab-bench.jpg'
import labEquipment from '../assets/images/hero/hero-06-lab-equipment.jpg'

export const LABS = [
  {
    id: 'lab1',
    name: 'Communication Engineering Laboratory',
    image: labBench,
    capacity: '30 Students',
    description:
      'Equipped for hands-on experiments in analog and digital communication systems, modulation techniques, and signal transmission.',
    equipment: ['Spectrum Analyzers', 'Signal Generators', 'Oscilloscopes', 'Communication Trainer Kits'],
  },
  {
    id: 'lab2',
    name: 'VLSI & Microelectronics Laboratory',
    image: labEquipment,
    capacity: '25 Students',
    description:
      'Dedicated to digital IC design, FPGA prototyping, and microelectronics fabrication process training.',
    equipment: ['FPGA Development Boards', 'IC Testers', 'CAD Design Workstations', 'Logic Analyzers'],
  },
  {
    id: 'lab3',
    name: 'Electronics Laboratory',
    image: labBench,
    capacity: '30 Students',
    description:
      'Foundational laboratory for analog and digital electronics coursework, circuit design, and prototyping.',
    equipment: ['Breadboarding Stations', 'DC Power Supplies', 'Function Generators', 'Digital Multimeters'],
  },
  {
    id: 'lab4',
    name: 'Microwave & Antenna Laboratory',
    image: labEquipment,
    capacity: '20 Students',
    description:
      'Supports antenna design, RF circuit measurement, and microwave engineering research and coursework.',
    equipment: ['Vector Network Analyzer', 'Anechoic Test Setup', 'Waveguide Components', 'RF Signal Sources'],
  },
  {
    id: 'lab5',
    name: 'Power Electronics Laboratory',
    image: labBench,
    capacity: '25 Students',
    description:
      'Focused on power converter design, motor drives, and renewable energy system integration experiments.',
    equipment: ['Power Converter Modules', 'Motor Drive Test Rigs', 'Solar Emulators', 'Data Acquisition Systems'],
  },
  {
    id: 'lab6',
    name: 'Computer & Simulation Laboratory',
    image: labEquipment,
    capacity: '40 Students',
    description:
      'General-purpose computing lab used for simulation coursework, programming, and CAD/EDA tool training.',
    equipment: ['Workstations with EDA/Simulation Suites', 'High-Speed Network', 'Projection System'],
  },
]
