import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="container-custom py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">E-Learning Pro</h3>
            <p className="text-sm text-gray-600">
              La plateforme de référence pour apprendre le développement web.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Cours</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/cours/javascript-debutant">JavaScript</Link></li>
              <li><Link href="/cours/python-avance">Python</Link></li>
              <li><Link href="/cours/nextjs-14">Next.js</Link></li>
              <li><Link href="/cours">Tous les cours</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Liens utiles</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/a-propos">À propos</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Légal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
              <li><Link href="/confidentialite">Confidentialité</Link></li>
              <li><Link href="/cgv">CGV</Link></li>
              <li><Link href="/cookies">Cookies</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} E-Learning Pro. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}