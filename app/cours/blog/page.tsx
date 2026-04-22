import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles et tutoriels sur le développement web, JavaScript, React, Next.js et plus.',
}

const articles = [
  {
    id: '1',
    title: 'Les bases de JavaScript en 2024',
    excerpt: 'Découvrez les fondamentaux de JavaScript et comment bien démarrer.',
    date: '2024-01-15',
    author: 'Jean Dupont',
    category: 'JavaScript',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
  },
  {
    id: '2',
    title: 'Next.js 14 : Tout ce qu\'il faut savoir',
    excerpt: 'Les nouvelles fonctionnalités de Next.js 14 expliquées simplement.',
    date: '2024-02-20',
    author: 'Marie Martin',
    category: 'Next.js',
    image: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=800&q=80',
  },
  {
    id: '3',
    title: 'Python pour les débutants',
    excerpt: 'Apprenez Python pas à pas avec des exemples concrets.',
    date: '2024-03-10',
    author: 'Pierre Leroy',
    category: 'Python',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
  },
]

const categories = ['Tous', 'JavaScript', 'Next.js', 'React', 'Python', 'TypeScript']

export default function BlogPage() {
  return (
    <div className="py-12">
      <div className="container-custom">
        <h1 className="mb-4">Blog</h1>
        <p className="mb-8 text-xl text-gray-600">
          Articles, tutoriels et actualités sur le développement web.
        </p>

        {/* Filtres par catégorie */}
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

        {/* Grille d'articles */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="card group">
              <div className="relative mb-4 h-48 overflow-hidden rounded-lg">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="mb-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                  {article.category}
                </span>
              </div>
              <h2 className="mb-2 text-xl">
                <Link href={`/blog/${article.id}`} className="hover:no-underline">
                  {article.title}
                </Link>
              </h2>
              <p className="mb-4 text-gray-600">{article.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{article.author}</span>
                <span>{article.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}