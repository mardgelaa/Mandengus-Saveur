import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Flame } from "lucide-react"

const menuCategories = [
  {
    title: "Plats Principaux",
    description: "Nos spécialités camerounaises préparées avec soin",
    items: [
      { name: "Ndolé Bœuf", price: "15€", description: "Feuilles amères mijotées avec bœuf tendre et arachides" },
      { name: "Ndolé Royal (Bœuf + Crevettes)", price: "17€", description: "Notre signature : bœuf et crevettes dans une sauce onctueuse", highlight: true },
      { name: "Ndolé Poisson Fumé", price: "17€", description: "Saveurs fumées authentiques du Cameroun" },
      { name: "Gombo", price: "17€", description: "Sauce gombo traditionnelle, texture unique" },
      { name: "Mbongo de Porc", price: "15€", description: "Sauce noire épicée, recette ancestrale" },
    ]
  },
  {
    title: "Grillades au Charbon",
    description: "Cuisson traditionnelle au feu de bois",
    items: [
      { name: "Poisson Braisé", price: "À partir de 20€", description: "Poisson entier grillé au charbon, selon grosseur", highlight: true },
      { name: "Poulet Braisé Entier", price: "À partir de 20€", description: "Poulet entier au charbon de bois, selon grosseur", highlight: true },
      { name: "Porc Braisé", price: "À partir de 15€", description: "Porc grillé aux épices africaines" },
      { name: "Brochettes de Bœuf ×10", price: "15€", description: "Tendres morceaux marinés et grillés" },
      { name: "Ailes de Poulet Braisées", price: "11€", description: "Croustillantes et savoureuses" },
      { name: "Cuisses de Poulet Braisées", price: "12€", description: "Juteuses et parfumées" },
    ]
  },
  {
    title: "Petites Faims",
    description: "Entrées et en-cas gourmands",
    items: [
      { name: "Poisson Frit Sauté aux Légumes", price: "15€", description: "Poisson croustillant, légumes croquants" },
      { name: "Crevettes Sautées", price: "15€", description: "Crevettes fraîches aux épices" },
      { name: "Gésiers de Poulet Rôtis", price: "10€", description: "Tendres et savoureux" },
      { name: "Tripes de Bœuf Sautées", price: "10€", description: "Préparation traditionnelle" },
      { name: "Beignets Haricots", price: "11€", description: "Beignets moelleux aux haricots" },
      { name: "Beignets de Farine ×10", price: "3€", description: "Légers et dorés" },
    ]
  },
  {
    title: "Accompagnements",
    description: "Pour compléter votre repas",
    items: [
      { name: "Frites de Plantains", price: "—", description: "Plantains mûrs frits, dorés et sucrés" },
      { name: "Plantains Bouillis", price: "—", description: "Doux et fondants" },
      { name: "Manioc", price: "—", description: "Racine traditionnelle cuite" },
      { name: "Bâtons de Manioc", price: "—", description: "Selon disponibilité" },
      { name: "Miondos", price: "—", description: "Selon disponibilité" },
      { name: "Riz Blanc", price: "—", description: "Riz parfumé nature" },
      { name: "Riz Sauté", price: "—", description: "Riz sauté aux légumes" },
    ]
  }
]

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-green-dark">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/hero-african-food.jpg')] bg-cover bg-center" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-gold text-sm tracking-[0.2em] mb-4 font-light">
            MANDENGUS SAVEURS
          </span>
          <h1 className="text-5xl md:text-6xl font-semibold text-primary-foreground mb-6">
            Notre Carte
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-light">
            Des plats authentiques préparés avec des ingrédients frais et une passion 
            pour les saveurs traditionnelles du Cameroun.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-20 last:mb-0">
              {/* Category Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-4 mb-4">
                  <span className="h-px w-12 bg-accent" />
                  <Flame className="text-accent" size={24} />
                  <span className="h-px w-12 bg-accent" />
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
                  {category.title}
                </h2>
                <p className="text-muted-foreground text-lg">{category.description}</p>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div 
                    key={itemIndex}
                    className={`p-6 rounded-lg border transition-all hover:shadow-lg ${
                      item.highlight 
                        ? "bg-primary/5 border-primary/20 hover:border-primary/40" 
                        : "bg-card border-border hover:border-primary/20"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        {item.name}
                        {item.highlight && (
                          <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-medium">
                            Populaire
                          </span>
                        )}
                      </h3>
                      <span className="text-lg font-semibold text-primary whitespace-nowrap ml-4">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card p-8 rounded-lg border border-border text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Informations Livraison
            </h3>
            <p className="text-muted-foreground text-lg mb-6">
              Frais de livraison : <span className="text-accent font-semibold">5€ à 10€</span> selon proximité
            </p>
            <p className="text-muted-foreground">
              Les accompagnements sont inclus avec les plats principaux. 
              Contactez-nous pour toute demande spéciale.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
