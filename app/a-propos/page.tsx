import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Award, Users, Utensils, Clock } from "lucide-react"

const stats = [
  { icon: Utensils, value: "15+", label: "Plats Authentiques" },
  { icon: Users, value: "100%", label: "Fait Maison" },
  { icon: Award, value: "★★★★★", label: "Satisfaction Client" },
  { icon: Clock, value: "Rapide", label: "Livraison" },
]

const story = [
  {
    title: "Nos Racines",
    content: "Mandengus Saveurs est né d'une passion profonde pour la cuisine camerounaise authentique. Notre mission : faire découvrir les saveurs uniques de notre patrimoine culinaire à tous les amateurs de bonne cuisine."
  },
  {
    title: "Notre Cuisine",
    content: "Chaque plat est préparé selon les recettes traditionnelles transmises de génération en génération. Nous utilisons des ingrédients frais et de qualité, importés directement du Cameroun ou soigneusement sélectionnés localement."
  },
  {
    title: "Notre Engagement",
    content: "La cuisson au charbon de bois n'est pas qu'une méthode pour nous, c'est une philosophie. Elle confère à nos grillades ce goût fumé inimitable qui fait la réputation de la cuisine africaine."
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-green-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/restaurant-interior.jpg"
            alt="Restaurant Mandengus Saveurs"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-gold text-sm tracking-[0.2em] mb-4 font-light">
            NOTRE HISTOIRE
          </span>
          <h1 className="text-5xl md:text-6xl font-semibold text-primary-foreground mb-6 text-balance">
            À Propos de Mandengus Saveurs
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-light">
            Une passion pour la cuisine camerounaise authentique, 
            transmise avec amour et tradition.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-semibold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/images/chef-cooking.jpg"
                  alt="Chef préparant des plats traditionnels"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-xl hidden md:block">
                <p className="text-lg font-semibold">Cuisine</p>
                <p className="text-3xl font-bold">100%</p>
                <p className="text-sm opacity-90">Authentique</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="text-accent text-sm tracking-[0.2em] font-medium">QUI SOMMES-NOUS</span>
              <h2 className="text-4xl md:text-5xl font-semibold text-foreground mt-4 mb-8 text-balance">
                Une Passion pour l&apos;Authenticité
              </h2>
              
              <div className="space-y-8">
                {story.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-3">
                      <span className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      {section.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed pl-11">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent text-sm tracking-[0.2em] font-medium">NOS SPÉCIALITÉS</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mt-4 text-balance">
              Ce Qui Nous Rend Uniques
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🔥</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Cuisson au Charbon</h3>
              <p className="text-muted-foreground leading-relaxed">
                Nos viandes et poissons sont braisés au charbon de bois pour ce goût fumé 
                authentique qui fait la différence.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Ingrédients Premium</h3>
              <p className="text-muted-foreground leading-relaxed">
                Des épices importées du Cameroun aux légumes frais locaux, 
                nous sélectionnons le meilleur pour nos plats.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Recettes Familiales</h3>
              <p className="text-muted-foreground leading-relaxed">
                Chaque plat est préparé selon des recettes transmises de génération 
                en génération dans nos familles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-primary-foreground mb-6 text-balance">
            Découvrez Notre Carte
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 font-light">
            Explorez notre sélection de plats authentiques et laissez-vous transporter 
            par les saveurs du Cameroun.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-green-dark px-8 py-4 text-lg font-medium transition-all hover:gap-3"
          >
            Voir la Carte
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
