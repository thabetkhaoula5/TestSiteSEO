import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tous les cours',
  description: 'Découvrez notre catalogue complet de cours en ligne. JavaScript, Python, React, Next.js et plus encore. Formations pour tous les niveaux.',
  alternates: {
    canonical: '/cours',
  },
}

const allCourses = [
  {
    id: 'javascript-debutant',
    title: 'JavaScript pour débutants',
    description: 'Apprenez les bases de JavaScript, le langage du web. Variables, fonctions, objets, DOM et plus.',
    category: 'JavaScript',
    level: 'Débutant',
    duration: '12h',
    students: 15420,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
  },
  {
    id: 'python-avance',
    title: 'Python Avancé',
    description: 'Maîtrisez Python avec des projets concrets. Analyse de données, API, tests unitaires.',
    category: 'Python',
    level: 'Intermédiaire',
    duration: '20h',
    students: 8750,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
  },
  {
    id: 'nextjs-14',
    title: 'Next.js 14 - Le guide complet',
    description: 'Créez des applications web modernes avec Next.js 14. App Router, Server Components, SEO.',
    category: 'React',
    level: 'Avancé',
    duration: '15h',
    students: 5230,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=800&q=80',
  },
  {
    id: 'react-fundamentals',
    title: 'React - Les fondamentaux',
    description: 'Composants, hooks, state management, context API. Tout ce qu\'il faut pour maîtriser React.',
    category: 'React',
    level: 'Intermédiaire',
    duration: '18h',
    students: 12450,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
  },
  {
    id: 'typescript-masterclass',
    title: 'TypeScript Masterclass',
    description: 'Typage avancé, génériques, décorateurs. Passez au niveau supérieur avec TypeScript.',
    category: 'TypeScript',
    level: 'Avancé',
    duration: '10h',
    students: 3890,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
  },
  {
    id: 'html-css-avance',
    title: 'HTML & CSS Avancé',
    description: 'Flexbox, Grid, animations, responsive design. Créez des interfaces modernes.',
    category: 'HTML/CSS',
    level: 'Intermédiaire',
    duration: '14h',
    students: 11230,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=800&q=80',
  },
]

const categories = ['Tous', 'JavaScript', 'Python', 'React', 'TypeScript', 'HTML/CSS']

export default function CoursesPage() {
  return (
    <div className="py-12">
      <div className="container-custom">
        <h1 className="mb-8">Tous les cours</h1>
        
        {/* Filtres */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition-all hover:border-primary hover:text-primary"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille de cours */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allCourses.map((course) => (
            <article key={course.id} className="card group">
              <div className="relative mb-4 h-48 overflow-hidden rounded-lg">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="mb-2 flex items-center gap-2 text-sm">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                  {course.category}
                </span>
                <span className="text-gray-500">{course.level}</span>
              </div>
              <h2 className="mb-2 text-xl">
                <Link href={`/cours/${course.id}`} className="hover:no-underline">
                  {course.title}
                </Link>
              </h2>
              <p className="mb-4 text-gray-600">{course.description}</p>
              <div className="mb-4 flex items-center gap-4 text-sm text-gray-500">
                <span>⏱️ {course.duration}</span>
                <span>👥 {course.students.toLocaleString()} étudiants</span>
                <span>⭐ {course.rating}</span>
              </div>
              <Link 
                href={`/cours/${course.id}`} 
                className="font-medium text-primary hover:underline"
              >
                Voir le cours →
              </Link>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center gap-2">
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50" disabled>
            ← Précédent
          </button>
          <button className="rounded-lg bg-primary px-4 py-2 text-white">1</button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">2</button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">3</button>
          <button className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">
            Suivant →
          </button>
        </div>
      </div>
    </div>
  )
}