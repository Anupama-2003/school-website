import React from 'react';
import { Link } from 'react-router-dom';
import StageCard from '../components/StageCard';

const stages = [
  {
    tag: 'Stage 1 · Foundational',
    title: 'Foundational Stage',
    grades: 'Grades 1 – 2',
    ages: '5 – 7',
    icon: '🌱',
    description:
      'The Foundational Stage focuses on building core literacy and numeracy skills through play-based and experiential learning. Children develop curiosity, creativity, and a love for learning in a safe and nurturing classroom environment.',
    subjects: ['English Language', 'Mathematics', 'Environmental Studies', 'Creative Arts', 'Physical Education', 'Music'],
    activities: ['Story time & reading circles', 'Number games & puzzles', 'Art & craft projects', 'Outdoor play & exploration', 'Show & tell sessions'],
    outcomes: ['Read and write simple sentences', 'Count and perform basic arithmetic', 'Express ideas creatively', 'Develop social and emotional skills', 'Build curiosity and confidence'],
  },
  {
    tag: 'Stage 2 · Preparatory',
    title: 'Preparatory Stage',
    grades: 'Grades 3 – 5',
    ages: '8 – 10',
    icon: '📖',
    description:
      'The Preparatory Stage strengthens foundational skills and introduces structured academic subjects. Students begin to develop independent thinking, research habits, and collaborative skills that prepare them for the middle school curriculum.',
    subjects: ['English & Composition', 'Mathematics', 'Science', 'Social Studies', 'Computer Basics', 'Religious Education', 'Physical Education'],
    activities: ['Science experiments', 'Group projects & presentations', 'Library research sessions', 'Drama & public speaking', 'Sports tournaments'],
    outcomes: ['Write structured essays and reports', 'Apply mathematical concepts to problems', 'Understand basic scientific principles', 'Work effectively in teams', 'Use computers for learning'],
  },
  {
    tag: 'Stage 3 · Middle',
    title: 'Middle School Stage',
    grades: 'Grades 6 – 8',
    ages: '11 – 13',
    icon: '🔬',
    description:
      'The Middle School Stage deepens academic knowledge across core disciplines while encouraging critical thinking and problem-solving. Students explore STEM subjects, humanities, and the arts, developing a well-rounded academic profile.',
    subjects: ['Advanced Mathematics', 'Biology', 'Chemistry', 'Physics', 'Literature', 'History & Geography', 'Computer Science', 'French / Kiswahili'],
    activities: ['Science fair projects', 'Debate club', 'Coding & robotics', 'Community service', 'Inter-school competitions', 'Field trips'],
    outcomes: ['Analyse and solve complex problems', 'Conduct basic scientific experiments', 'Write analytical and persuasive essays', 'Develop digital literacy skills', 'Demonstrate leadership and teamwork'],
  },
  {
    tag: 'Stage 4 · Secondary',
    title: 'Secondary Stage',
    grades: 'Grades 9 – 12',
    ages: '14 – 18',
    icon: '🎓',
    description:
      'The Secondary Stage prepares students for national examinations, university admission, and professional life. Students choose specialisation tracks and engage in advanced coursework, internships, and leadership programs that shape their future careers.',
    subjects: ['Calculus & Statistics', 'Advanced Physics', 'Advanced Chemistry', 'Economics', 'Business Studies', 'Computer Programming', 'Literature in English', 'Geography'],
    activities: ['University preparation workshops', 'Career mentorship program', 'Research & thesis projects', 'Student leadership council', 'Internship placements', 'National exam preparation'],
    outcomes: ['Qualify for university admission', 'Develop specialised subject expertise', 'Build a professional portfolio', 'Lead school initiatives confidently', 'Apply knowledge to real-world challenges'],
  },
];

const overview = [
  { icon: '📚', label: 'Academic Stages', value: '4' },
  { icon: '🎯', label: 'Core Subjects', value: '30+' },
  { icon: '🏅', label: 'Extracurriculars', value: '20+' },
  { icon: '👩‍🏫', label: 'Qualified Teachers', value: '80+' },
];

export default function Curriculum() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-blue-800 text-white py-16 px-6 text-center">
        <span className="text-sm font-semibold bg-white/10 border border-white/20 px-4 py-1 rounded-full">
          📘 Academic Curriculum
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-3">Our Curriculum Framework</h1>
        <p className="text-blue-200 max-w-2xl mx-auto text-lg">
          A structured, holistic curriculum across 4 stages — designed to nurture every learner from early childhood through to university readiness.
        </p>
      </div>

      {/* Overview Stats */}
      <section className="bg-white py-10 px-6 shadow-sm">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {overview.map((o) => (
            <div key={o.label} className="p-4">
              <div className="text-4xl mb-2">{o.icon}</div>
              <p className="text-3xl font-extrabold text-primary">{o.value}</p>
              <p className="text-gray-500 text-sm mt-1">{o.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Stages */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Click to Expand</span>
            <h2 className="text-3xl font-bold text-primary mt-2">The 4 Learning Stages</h2>
            <p className="text-gray-400 text-sm mt-2">Select any stage to explore subjects, activities, and learning outcomes.</p>
          </div>

          {/* Stage timeline connector */}
          <div className="hidden md:flex items-center justify-between mb-10 px-4">
            {stages.map((s, i) => (
              <React.Fragment key={s.title}>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-3xl">{s.icon}</span>
                  <span className="text-xs font-semibold text-primary">{s.grades}</span>
                </div>
                {i < stages.length - 1 && (
                  <div className="flex-1 h-0.5 bg-gradient-to-r from-primary to-blue-300 mx-2" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="space-y-4">
            {stages.map((stage, i) => (
              <StageCard key={stage.title} stage={stage} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-secondary uppercase tracking-widest">Our Philosophy</span>
            <h2 className="text-3xl font-bold text-primary mt-2">How We Teach</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🧠', title: 'Critical Thinking', desc: 'We encourage students to question, analyse, and form their own well-reasoned conclusions.' },
              { icon: '🤝', title: 'Collaborative Learning', desc: 'Group projects and peer learning build communication, empathy, and teamwork skills.' },
              { icon: '💡', title: 'Project-Based Learning', desc: 'Real-world projects connect classroom knowledge to practical, meaningful applications.' },
              { icon: '🎨', title: 'Creative Expression', desc: 'Arts, music, and drama are integrated across all stages to develop creative confidence.' },
              { icon: '📊', title: 'Data-Driven Assessment', desc: 'Regular formative assessments help teachers personalise learning for every student.' },
              { icon: '🌍', title: 'Global Perspective', desc: 'Our curriculum incorporates global issues, cultures, and citizenship education.' },
            ].map((a) => (
              <div key={a.title} className="flex gap-4 p-5 border border-gray-100 rounded-2xl hover:shadow transition">
                <span className="text-3xl shrink-0">{a.icon}</span>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">{a.title}</h4>
                  <p className="text-gray-500 text-sm">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-primary to-blue-800 text-white text-center">
        <h2 className="text-3xl font-extrabold mb-3">Ready to Enrol Your Child?</h2>
        <p className="text-blue-200 mb-8 max-w-lg mx-auto">
          Give your child access to a world-class curriculum. Applications for 2025 are now open.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/admissions"
            className="bg-secondary hover:bg-yellow-500 text-white font-semibold px-10 py-3 rounded-full transition shadow-lg">
            Apply Now
          </Link>
          <Link to="/contact"
            className="border border-white/40 hover:bg-white/10 text-white font-semibold px-10 py-3 rounded-full transition">
            Ask a Question
          </Link>
        </div>
      </section>
    </div>
  );
}
