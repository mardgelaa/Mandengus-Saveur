import Link from "next/link"
import { MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-green-dark text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <div>
            <div className="mb-4">
              <span className="text-3xl font-semibold tracking-wide text-gold">
                MANDENGUS
              </span>
              <span className="block text-sm tracking-[0.3em] text-gold-dark font-light">
                SAVEURS
              </span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Restaurant gastronomique africain vous proposant une cuisine authentique 
              du Cameroun. Des saveurs uniques préparées avec passion et tradition.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-semibold text-gold mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Notre Carte
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Contact & Livraison
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-gold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-gold mt-1 shrink-0" />
                <span className="text-primary-foreground/80">Contactez-nous pour commander</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-gold mt-1 shrink-0" />
                <span className="text-primary-foreground/80">Livraison disponible</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-gold mt-1 shrink-0" />
                <span className="text-primary-foreground/80">Frais de livraison : 5€ à 10€ selon proximité</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Mandengus Saveurs. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
