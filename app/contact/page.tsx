"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Phone, Clock, MapPin, Truck, MessageCircle, ChevronDown } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "Comment passer commande ?",
    answer: "Contactez-nous par téléphone pour passer votre commande. Nous vous confirmerons le délai de préparation et de livraison."
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "Les délais varient selon votre localisation et notre charge de travail. Comptez généralement entre 30 minutes et 1h30 pour la livraison."
  },
  {
    question: "Les accompagnements sont-ils inclus ?",
    answer: "Oui, les accompagnements (plantains, riz, manioc) sont inclus avec nos plats principaux. Vous pouvez choisir celui de votre préférence lors de la commande."
  },
  {
    question: "Proposez-vous des plats végétariens ?",
    answer: "Nous pouvons adapter certains plats sur demande. N'hésitez pas à nous contacter pour discuter de vos besoins alimentaires spécifiques."
  },
  {
    question: "Comment sont calculés les frais de livraison ?",
    answer: "Les frais de livraison varient de 5€ à 10€ selon la distance. Nous vous confirmerons le montant exact lors de votre commande."
  }
]

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-green-dark">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-gold text-sm tracking-[0.2em] mb-4 font-light">
            CONTACTEZ-NOUS
          </span>
          <h1 className="text-5xl md:text-6xl font-semibold text-primary-foreground mb-6">
            Contact & Livraison
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-light">
            Commandez vos plats préférés et faites-vous livrer directement chez vous. 
            Nous sommes à votre écoute.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-card p-8 rounded-lg border border-border text-center hover:border-primary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Téléphone</h3>
              <p className="text-muted-foreground">Appelez pour commander</p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border text-center hover:border-primary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Message</h3>
              <p className="text-muted-foreground">Envoyez-nous un SMS</p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border text-center hover:border-primary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Horaires</h3>
              <p className="text-muted-foreground">Contactez-nous pour connaître nos disponibilités</p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border text-center hover:border-primary/30 transition-colors">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Livraison</h3>
              <p className="text-muted-foreground">5€ à 10€ selon proximité</p>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-accent text-sm tracking-[0.2em] font-medium">LIVRAISON</span>
                <h2 className="text-3xl md:text-4xl font-semibold text-foreground mt-4 mb-6 text-balance">
                  Faites-vous Livrer vos Plats Favoris
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Nous livrons vos plats fraîchement préparés directement à votre porte. 
                  Les frais de livraison varient selon votre localisation pour vous garantir 
                  le meilleur service possible.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-primary-foreground text-sm">✓</span>
                    </div>
                    <span className="text-foreground">Plats préparés à la commande</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-primary-foreground text-sm">✓</span>
                    </div>
                    <span className="text-foreground">Emballages adaptés pour garder la chaleur</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-primary-foreground text-sm">✓</span>
                    </div>
                    <span className="text-foreground">Accompagnements inclus avec les plats</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card p-8 rounded-lg border border-border">
                <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                  <MapPin className="text-accent" />
                  Zones de Livraison
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Zone proche</span>
                    <span className="text-primary font-semibold">5€</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Zone intermédiaire</span>
                    <span className="text-primary font-semibold">7€</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Zone éloignée</span>
                    <span className="text-primary font-semibold">10€</span>
                  </div>
                  <p className="text-muted-foreground text-sm pt-2">
                    Le tarif exact vous sera communiqué lors de votre commande selon votre adresse.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-accent text-sm tracking-[0.2em] font-medium">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mt-4 text-balance">
              Questions Fréquentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-background border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="text-lg font-medium text-foreground pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-accent-foreground mb-6 text-balance">
            Prêt à Commander ?
          </h2>
          <p className="text-xl text-accent-foreground/80 mb-8 font-light">
            Contactez-nous dès maintenant pour passer votre commande 
            et savourer la cuisine camerounaise chez vous.
          </p>
          <div className="inline-flex items-center gap-3 bg-background text-foreground px-8 py-4 rounded-lg text-lg font-medium">
            <Phone size={24} />
            Appelez pour Commander
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
