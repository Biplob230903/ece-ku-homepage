import { Users, GraduationCap, FlaskConical, BookOpen } from 'lucide-react'

// Sample figures — replace with the discipline's actual current numbers.
export const STATS = [
  { id: 'faculty', label: 'Faculty Members', value: 22, suffix: '+', icon: Users },
  { id: 'students', label: 'Enrolled Students', value: 480, suffix: '+', icon: GraduationCap },
  { id: 'labs', label: 'Research Laboratories', value: 8, suffix: '', icon: FlaskConical },
  { id: 'publications', label: 'Research Publications', value: 150, suffix: '+', icon: BookOpen },
]
