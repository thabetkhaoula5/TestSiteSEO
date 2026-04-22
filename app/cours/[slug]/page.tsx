// app/cours/[slug]/page.tsx

import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata, ResolvingMetadata } from 'next'
import TrackedButton from '@/components/TrackedButton'

interface CoursePageProps {
  params: { slug: string }
}

// Données mockées (à remplacer par une API ou BDD)
const coursesData: Record<string, any> = {
  'javascript-debutant': {
    title: 'JavaScript pour débutants',
    description: 'Apprenez les bases de JavaScript, le langage du web.',
    longDescription: 'Ce cours complet vous guidera à travers tous les concepts fondamentaux de JavaScript. Vous apprendrez les variables, les fonctions, les objets, la manipulation du DOM, les événements, et bien plus encore. Chaque module comprend des exercices pratiques pour renforcer votre apprentissage.',
    category: 'JavaScript',
    level: 'Débutant',
    duration: '12h',
    students: 15420,
    rating: 4.8,
    price: 'Gratuit',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=1200&q=80',
    instructor: 'Jean Dupont',
    modules: [
      'Introduction à JavaScript',
      'Variables et types de données',
      'Fonctions et portée',
      'Objets et tableaux',
      'Manipulation du DOM',
      'Événements',
      'Asynchrone et Promises',
      'Projet final : Application To-Do List',
    ],
    prerequisites: ['Connaissances de base en HTML/CSS'],
  },
  'python-avance': {
    title: 'Python Avancé',
    description: 'Maîtrisez Python avec des projets concrets et l\'analyse de données.',
    longDescription: 'Ce cours avancé vous emmène au-delà des bases de Python. Vous apprendrez la programmation orientée objet, les décorateurs, les générateurs, le traitement de données avec Pandas, et la création d\'API avec FastAPI.',
    category: 'Python',
    level: 'Intermédiaire',
    duration: '20h',
    students: 8750,
    rating: 4.9,
    price: '49€',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=80',
    instructor: 'Marie Curie',
    modules: [
      'Rappels Python',
      'Programmation Orientée Objet',
      'Décorateurs et Générateurs',
      'Manipulation de données avec Pandas',
      'Visualisation avec Matplotlib',
      'Création d\'API avec FastAPI',
      'Tests unitaires',
      'Projet final : Dashboard Analytics',
    ],
    prerequisites: ['Python débutant', 'Bases en programmation'],
  },
  'nextjs-14': {
    title: 'Next.js 14 - Le guide complet',
    description: 'Créez des applications web modernes avec Next.js 14 et React.',
    longDescription: 'Maîtrisez Next.js 14 et l\'App Router. Ce cours couvre les Server Components, le rendu hybride, l\'optimisation SEO, les API Routes, et le déploiement sur Vercel. Construisez une application e-commerce complète.',
    category: 'React',
    level: 'Avancé',
    duration: '15h',
    students: 5230,
    rating: 4.7,
    price: '79€',
    image: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=1200&q=80',
    instructor: 'Pierre Durand',
    modules: [
      'Introduction à Next.js 14',
      'App Router vs Pages Router',
      'Server Components et Client Components',
      'Gestion des données (fetch, cache)',
      'Optimisation SEO et Métadonnées',
      'Authentification avec NextAuth',
      'API Routes et Server Actions',
      'Déploiement sur Vercel',
    ],
    prerequisites: ['React intermédiaire', 'JavaScript ES6+'],
  },
}

export async function generateMetadata(
  { params }: CoursePageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const course = coursesData[params.slug]
  
  if (!course) {
    return {
      title: 'Cours non trouvé',
      description: 'Le cours que vous recherchez n\'existe pas.',
    }
  }

  const previousImages = (await parent).openGraph?.images || []

  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.image, ...previousImages],
    },
    alternates: {
      canonical: `/cours/${params.slug}`,
    },
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = coursesData[params.slug]

  if (!course) {
    notFound()
  }

  // Calculer le prix numérique pour GA4
  const getPriceValue = (priceStr: string): number => {
    if (priceStr === 'Gratuit') return 0
    return parseFloat(priceStr.replace('€', '').replace(',', '.'))
  }

  return (
    <div className="py-12">
      <div className="container-custom">
        {/* Fil d'Ariane */}
        <nav className="mb-8 text-sm text-gray-500" aria-label="Fil d'Ariane">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/cours" className="hover:text-primary">
                Cours
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-gray-900">{course.title}</span>
            </li>
          </ol>
        </nav>

        {/* Hero du cours */}
        <div className="mb-12 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                {course.category}
              </span>
              <span className="text-sm text-gray-500">{course.level}</span>
            </div>
            
            <h1 className="mb-4">{course.title}</h1>
            
            <p className="mb-6 text-xl text-gray-600">{course.description}</p>
            
            <div className="mb-8 flex flex-wrap gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <span aria-hidden="true">👤</span> {course.instructor}
              </span>
              <span className="flex items-center gap-1">
                <span aria-hidden="true">⏱️</span> {course.duration}
              </span>
              <span className="flex items-center gap-1">
                <span aria-hidden="true">👥</span> {course.students.toLocaleString()} étudiants
              </span>
              <span className="flex items-center gap-1">
                <span aria-hidden="true">⭐</span> {course.rating} / 5
              </span>
            </div>
            
            {/* Bouton avec tracking GA4 */}
            <TrackedButton
              eventName="begin_checkout"
              eventParams={{
                currency: 'EUR',
                value: getPriceValue(course.price),
                items: [{
                  item_id: params.slug,
                  item_name: course.title,
                  item_category: course.category,
                  item_category2: course.level,
                  price: getPriceValue(course.price),
                  quantity: 1,
                }]
              }}
              className="btn-primary inline-block"
            >
              {course.price === 'Gratuit' ? 'Commencer gratuitement' : `Acheter le cours - ${course.price}`}
            </TrackedButton>
          </div>
          
          <div className="relative h-[400px] overflow-hidden rounded-2xl">
            <Image
              src={course.image}
              alt={course.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Contenu du cours */}
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-2xl">Description du cours</h2>
            <p className="mb-8 text-gray-600">{course.longDescription}</p>
            
            <h2 className="mb-4 text-2xl">Contenu du cours</h2>
            <div className="space-y-2">
              {course.modules.map((module: string, index: number) => (
                <div key={index} className="flex items-center gap-4 rounded-lg border border-gray-200 p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {index + 1}
                  </span>
                  <span>{module}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="mb-4 text-lg font-semibold">Prérequis</h3>
              <ul className="mb-6 space-y-2">
                {course.prerequisites.map((prereq: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>

              {/* Bouton dans la sidebar avec tracking GA4 */}
              <TrackedButton
                eventName="begin_checkout"
                eventParams={{
                  currency: 'EUR',
                  value: getPriceValue(course.price),
                  items: [{
                    item_id: params.slug,
                    item_name: course.title,
                    item_category: course.category,
                    item_category2: course.level,
                    price: getPriceValue(course.price),
                    quantity: 1,
                  }]
                }}
                className="btn-primary block w-full text-center"
              >
                {course.price === 'Gratuit' ? 'S\'inscrire maintenant' : `Acheter maintenant - ${course.price}`}
              </TrackedButton>
              
              <p className="mt-4 text-center text-xs text-gray-500">
                Paiement sécurisé • Accès à vie
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}