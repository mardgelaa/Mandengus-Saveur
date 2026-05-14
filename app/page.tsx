import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Flame, Heart, Leaf } from "lucide-react"

const featuredDishes = [
  {
    name: "Ndolé Royal",
    description: "Notre plat signature : bœuf et crevettes dans une sauce aux feuilles amères",
    price: "17€",
    image: "/images/ndole.jpg",
  },
  {
    name: "Poulet Braisé",
    description: "Poulet entier cuit au charbon de bois, saveurs fumées authentiques",
    price: "À partir de 20€",
    image: "/images/poulet-braise.jpg",
  },
  {
    name: "Poisson Braisé",
    description: "Poisson frais grillé au charbon, assaisonné aux épices africaines",
    price: "À partir de 20€",
    image: "/images/poisson-braise.jpg",
  },
]

const values = [
  {
    icon: Flame,
    title: "Cuisson Traditionnelle",
    description: "Nos viandes sont braisées au charbon de bois pour des saveurs authentiques et fumées.",
  },
  {
    icon: Leaf,
    title: "Produits Frais",
    description: "Nous sélectionnons les meilleurs ingrédients pour une cuisine de qualité.",
  },
  {
    icon: Heart,
    title: "Fait Maison",
    description: "Chaque plat est préparé avec amour selon les recettes traditionnelles camerounaises.",
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-african-food.jpg"
            alt="Cuisine gastronomique africaine"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-dark/90 via-green-dark/70 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-block text-gold text-lg tracking-[0.2em] mb-4 font-light">
              RESTAURANT GASTRONOMIQUE AFRICAIN
            </span>
            <h1 className="text-5xl md:text-7xl font-semibold text-primary-foreground mb-6 leading-tight text-balance">
              L&apos;Art de la Cuisine Camerounaise
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed font-light">
              Découvrez les saveurs authentiques du Cameroun. Des plats traditionnels 
              préparés avec passion, des ingrédients frais et une cuisson au charbon de bois.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-medium transition-all hover:gap-3"
              >
                Découvrir Notre Carte
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-gold text-gold hover:bg-gold hover:text-green-dark px-8 py-4 text-lg font-medium transition-all"
              >
                Commander
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-gold/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gold rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent text-sm tracking-[0.2em] font-medium">NOS VALEURS</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mt-4 text-balance">
              Une Cuisine d&apos;Exception
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <value.icon size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="text-accent text-sm tracking-[0.2em] font-medium">SPÉCIALITÉS</span>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mt-4 text-balance">
                Nos Plats Signatures
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium mt-4 md:mt-0 transition-colors"
            >
              Voir toute la carte
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <div 
                key={index}
                className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/30 transition-all hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {dish.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-2">{dish.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary-foreground mb-6 text-balance">
            Prêt à Découvrir Nos Saveurs ?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 font-light">
            Commandez dès maintenant et faites-vous livrer vos plats préférés directement chez vous.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-green-dark px-8 py-4 text-lg font-medium transition-all"
          >
            Commander Maintenant
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
