import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Accueil',
  description: 'E-Learning Pro - Votre plateforme de cours en ligne pour développeurs. Apprenez JavaScript, Python, React et plus encore.',
}

const featuredCourses = [
  {
    id: 'javascript-debutant',
    title: 'JavaScript pour débutants',
    description: 'Apprenez les bases de JavaScript, le langage du web.',
    level: 'Débutant',
    duration: '12h',
    price: 'Gratuit',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
  },
  {
    id: 'python-avance',
    title: 'Python Avancé',
    description: 'Maîtrisez Python avec des projets concrets et l\'analyse de données.',
    level: 'Intermédiaire',
    duration: '20h',
    price: '49€',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
  },
  {
    id: 'nextjs-14',
    title: 'Next.js 14 - Le guide complet',
    description: 'Créez des applications web modernes avec Next.js 14 et React.',
    level: 'Avancé',
    duration: '15h',
    price: '79€',
    image: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=800&q=80',
  },
]

const testimonials = [
  {
    name: 'Marie Dupont',
    role: 'Développeuse Frontend',
    content: 'Grâce à cette plateforme, j\'ai pu décrocher mon premier emploi de développeuse en 6 mois.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616c24133cb?w=100&q=80',
  },
  {
    name: 'Thomas Martin',
    role: 'Lead Developer',
    content: 'Les cours sont excellents et très bien structurés. Je recommande à tous mes collègues.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    name: 'Sophie Leroy',
    role: 'Étudiante',
    content: 'La meilleure plateforme pour apprendre à coder. Les exercices pratiques font toute la différence.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-white to-secondary/10 py-20">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="mb-6 text-balance">
                Apprenez le développement web avec des experts
              </h1>
              <p className="mb-8 text-xl text-gray-600">
                Des cours complets en JavaScript, Python, React, Next.js et plus encore.
                Projets pratiques et certification à la clé.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/cours" className="btn-primary">
                  Explorer les cours
                </Link>
                <Link href="/login" className="btn-secondary">
                  Commencer gratuitement
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>+10 000 étudiants</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>4.8/5 (2 000+ avis)</span>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
                alt="Étudiants apprenant le code"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container-custom">
          <h2 className="mb-12 text-center">Nos cours populaires</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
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
                    {course.level}
                  </span>
                  <span className="text-gray-500">{course.duration}</span>
                </div>
                <h3 className="mb-2 text-xl">
                  <Link href={`/cours/${course.id}`} className="hover:no-underline">
                    {course.title}
                  </Link>
                </h3>
                <p className="mb-4 text-gray-600">{course.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{course.price}</span>
                  <Link href={`/cours/${course.id}`} className="font-medium text-primary hover:underline">
                    En savoir plus →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <h2 className="mb-12 text-center">Ce que disent nos étudiants</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card bg-white">
                <p className="mb-6 text-gray-600">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-white">Prêt à commencer votre parcours ?</h2>
          <p className="mb-8 text-xl text-white/90">
            Rejoignez plus de 10 000 étudiants et apprenez à coder dès aujourd'hui.
          </p>
          <Link href="/login" className="inline-block rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-white/90">
            Commencer gratuitement
          </Link>
        </div>
      </section>
    </>
  )
}