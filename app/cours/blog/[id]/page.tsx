import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface BlogPageProps {
  params: { id: string }
}

// Données mockées
const articlesData: Record<string, any> = {
  '1': {
    title: 'Les bases de JavaScript en 2024',
    content: `
      JavaScript est le langage de programmation le plus populaire au monde.
      Dans cet article, nous allons explorer les fondamentaux qui vous permettront
      de bien démarrer votre apprentissage.
      
      ## Pourquoi apprendre JavaScript ?
      
      JavaScript est partout : sites web, applications mobiles, serveurs, et même
      intelligence artificielle. C'est un investissement sûr pour votre carrière.
      
      ## Les variables et types de données
      
      Commençons par les bases : les variables. En JavaScript moderne, on utilise
      \`let\` et \`const\` pour déclarer des variables.
    `,
    author: 'Jean Dupont',
    date: '15 janvier 2024',
    readTime: '5 min',
    category: 'JavaScript',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=1200&q=80',
  },
  '2': {
    title: 'Next.js 14 : Tout ce qu\'il faut savoir',
    content: 'Contenu détaillé sur Next.js 14...',
    author: 'Marie Martin',
    date: '20 février 2024',
    readTime: '8 min',
    category: 'Next.js',
    image: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=1200&q=80',
  },
  '3': {
    title: 'Python pour les débutants',
    content: 'Guide complet pour débuter avec Python...',
    author: 'Pierre Leroy',
    date: '10 mars 2024',
    readTime: '6 min',
    category: 'Python',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&q=80',
  },
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const article = articlesData[params.id]
  
  if (!article) {
    return {
      title: 'Article non trouvé',
    }
  }

  return {
    title: article.title,
    description: article.content.substring(0, 160),
    openGraph: {
      title: article.title,
      description: article.content.substring(0, 160),
      images: [article.image],
    },
  }
}

export default function BlogArticlePage({ params }: BlogPageProps) {
  const article = articlesData[params.id]

  if (!article) {
    notFound()
  }

  return (
    <div className="py-12">
      <div className="container-custom">
        {/* Fil d'Ariane */}
        <nav className="mb-8 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary">Accueil</Link>
          {' / '}
          <Link href="/blog" className="hover:text-primary">Blog</Link>
          {' / '}
          <span className="text-gray-900">{article.title}</span>
        </nav>

        <article className="mx-auto max-w-3xl">
          {/* En-tête */}
          <div className="mb-8">
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm text-primary">
              {article.category}
            </span>
            <h1 className="mb-4">{article.title}</h1>
            <div className="flex items-center gap-4 text-gray-500">
              <span>{article.author}</span>
              <span>•</span>
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime} de lecture</span>
            </div>
          </div>

          {/* Image */}
          <div className="relative mb-8 h-[400px] overflow-hidden rounded-2xl">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Contenu */}
          <div className="prose prose-lg max-w-none">
            <p className="whitespace-pre-line">{article.content}</p>
          </div>

          {/* Navigation */}
          <div className="mt-12 border-t border-gray-200 pt-8">
            <Link href="/blog" className="text-primary hover:underline">
              ← Retour au blog
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}