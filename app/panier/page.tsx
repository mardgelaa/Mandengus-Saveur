"use client"

import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Minus, Plus, Trash2, ArrowRight, ArrowLeft,
  ShoppingBag, CheckCircle, MessageCircle,
  User, Truck, Clock, MapPin, Phone
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// ─── IMPORTANT : Remplacez par votre numéro WhatsApp (format international sans +) ───
const WHATSAPP_NUMBER = "33XXXXXXXXX"

type Step = 1 | 2 | 3

interface OrderForm {
  prenom: string
  nom: string
  telephone: string
  deliveryMode: "livraison" | "click-collect" | ""
  whenMode: "now" | "later" | ""
  date: string
  heure: string
  adresse: string
}

export default function PanierPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart()
  const [step, setStep] = useState<Step>(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState<OrderForm>({
    prenom: "",
    nom: "",
    telephone: "",
    deliveryMode: "",
    whenMode: "",
    date: "",
    heure: "",
    adresse: "",
  })

  const totalPrice = getTotalPrice()
  const deliveryFee = form.deliveryMode === "livraison" ? 7 : 0
  const grandTotal = totalPrice + deliveryFee
  const today = new Date().toISOString().split("T")[0]

  const update = (field: keyof OrderForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!form.prenom.trim()) e.prenom = "Prénom requis"
    if (!form.nom.trim()) e.nom = "Nom requis"
    if (!form.telephone.trim()) e.telephone = "Téléphone requis"
    else if (!/^[\d\s+\-()\\.]{8,}$/.test(form.telephone)) e.telephone = "Numéro invalide"
    if (!form.deliveryMode) e.deliveryMode = "Choisissez un mode de réception"
    if (!form.whenMode) e.whenMode = "Choisissez une option"
    if (form.whenMode === "later") {
      if (!form.date) e.date = "Date requise"
      if (!form.heure) e.heure = "Heure requise"
    }
    if (form.deliveryMode === "livraison" && !form.adresse.trim())
      e.adresse = "Adresse requise pour la livraison"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) setStep(3)
  }

  const getItemPrice = (price: string) => parseInt(price.replace(/\D/g, "")) || 0

  const sendWhatsApp = () => {
    const itemsList = items
      .map((item) => `• ${item.name} ×${item.quantity} — ${getItemPrice(item.price) * item.quantity}€`)
      .join("\n")

    const when =
      form.whenMode === "now"
        ? "Dès que possible"
        : `Le ${form.date} à ${form.heure}`

    const mode =
      form.deliveryMode === "livraison" ? "🚚 Livraison à domicile" : "🏠 Click & Collect"

    const lines = [
      "🍽️ *NOUVELLE COMMANDE — Mandengus Saveurs*",
      "",
      `👤 *Client :* ${form.prenom} ${form.nom.toUpperCase()}`,
      `📞 *Téléphone :* ${form.telephone}`,
      `🚗 *Mode :* ${mode}`,
      form.deliveryMode === "livraison" && form.adresse
        ? `📍 *Adresse :* ${form.adresse}`
        : null,
      `⏰ *Quand :* ${when}`,
      "",
      "📋 *Commande :*",
      itemsList,
      "",
      `💰 *Sous-total :* ${totalPrice}€`,
      form.deliveryMode === "livraison"
        ? `🚚 *Livraison :* ~${deliveryFee}€`
        : null,
      `✅ *TOTAL ESTIMÉ :* ${grandTotal}€`,
      "",
      "_Merci de confirmer la commande !_",
    ]
      .filter(Boolean)
      .join("\n")

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`
    window.open(url, "_blank")
    setSent(true)
    clearCart()
  }

  // ─── Step indicator ────────────────────────────────────────────────────────
  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-0 mb-12">
      {[
        { num: 1, label: "Panier" },
        { num: 2, label: "Informations" },
        { num: 3, label: "Confirmation" },
      ].map(({ num, label }, i) => (
        <div key={num} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                step > num
                  ? "bg-primary text-primary-foreground"
                  : step === num
                  ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {step > num ? "✓" : num}
            </div>
            <span
              className={cn(
                "text-xs font-medium whitespace-nowrap",
                step >= num ? "text-primary" : "text-muted-foreground"
              )}
            >
              {label}
            </span>
          </div>
          {i < 2 && (
            <div
              className={cn(
                "h-px w-16 md:w-24 mx-2 mb-5 transition-all duration-500",
                step > i + 1 ? "bg-primary" : "bg-border"
              )}
            />
          )}
        </div>
      ))}
    </div>
  )

  // ─── Panier vide ──────────────────────────────────────────────────────────
  if (items.length === 0 && step === 1 && !sent) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-[60vh] bg-background">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <ShoppingBag size={40} className="text-muted-foreground/50" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-3">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-8 text-center max-w-sm">
            Découvrez nos plats authentiques et ajoutez vos spécialités préférées.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Voir la carte <ArrowRight size={18} />
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  // ─── Commande envoyée ─────────────────────────────────────────────────────
  if (sent) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-[60vh] bg-background">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-3">Commande envoyée !</h1>
          <p className="text-muted-foreground mb-2 text-center max-w-md">
            Votre commande a été transmise via WhatsApp. Notre équipe va vous contacter rapidement pour confirmer.
          </p>
          <p className="text-muted-foreground mb-8 text-sm text-center">
            Merci de faire confiance à Mandengus Saveurs 🍽️
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-10 bg-green-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.2em] font-light">MANDENGUS SAVEURS</span>
          <h1 className="text-4xl md:text-5xl font-semibold text-primary-foreground mt-2">
            {step === 1 ? "Mon Panier" : step === 2 ? "Mes Informations" : "Récapitulatif"}
          </h1>
        </div>
      </section>

      <section className="py-12 bg-background min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4">
          <StepIndicator />

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* STEP 1 — Panier                                               */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {step === 1 && (
            <div>
              <div className="space-y-3 mb-8">
                {items.map((item) => {
                  const unitPrice = getItemPrice(item.price)
                  return (
                    <div
                      key={item.id}
                      className="bg-card border border-border rounded-lg p-4 flex items-center gap-4 hover:border-primary/20 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate">{item.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
                      </div>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 bg-secondary rounded-full px-2 py-1 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-background hover:bg-primary/10 transition-colors"
                          aria-label="Diminuer"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-7 text-center font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                          aria-label="Augmenter"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="font-semibold text-primary w-16 text-right shrink-0">
                        {unitPrice * item.quantity}€
                      </span>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                        aria-label="Supprimer"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Total */}
              <div className="bg-card border border-border rounded-lg p-5 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-foreground">Sous-total</span>
                  <span className="text-xl font-bold text-primary">{totalPrice}€</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Les frais de livraison seront précisés à l'étape suivante.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <ArrowLeft size={16} /> Continuer mes achats
                </Link>
                <button
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors shadow-md"
                >
                  Commander <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* STEP 2 — Formulaire                                           */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {step === 2 && (
            <div className="max-w-2xl mx-auto space-y-5">

              {/* Identité */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <User size={16} className="text-primary" />
                  </div>
                  Vos coordonnées
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Prénom *</label>
                    <input
                      type="text"
                      value={form.prenom}
                      onChange={(e) => update("prenom", e.target.value)}
                      placeholder="Jean"
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                        errors.prenom ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.prenom && <p className="text-xs text-destructive mt-1">{errors.prenom}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Nom *</label>
                    <input
                      type="text"
                      value={form.nom}
                      onChange={(e) => update("nom", e.target.value)}
                      placeholder="Dupont"
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                        errors.nom ? "border-destructive" : "border-input"
                      )}
                    />
                    {errors.nom && <p className="text-xs text-destructive mt-1">{errors.nom}</p>}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Téléphone *</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="tel"
                      value={form.telephone}
                      onChange={(e) => update("telephone", e.target.value)}
                      placeholder="+33 6 12 34 56 78"
                      className={cn(
                        "w-full pl-10 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                        errors.telephone ? "border-destructive" : "border-input"
                      )}
                    />
                  </div>
                  {errors.telephone && <p className="text-xs text-destructive mt-1">{errors.telephone}</p>}
                </div>
              </div>

              {/* Mode de livraison */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck size={16} className="text-primary" />
                  </div>
                  Mode de réception *
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      value: "livraison",
                      label: "Livraison",
                      desc: "À votre domicile · 5€–10€",
                      icon: Truck,
                    },
                    {
                      value: "click-collect",
                      label: "Click & Collect",
                      desc: "Retrait sur place · Gratuit",
                      icon: MapPin,
                    },
                  ].map(({ value, label, desc, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => update("deliveryMode", value)}
                      className={cn(
                        "p-5 rounded-lg border-2 text-left transition-all",
                        form.deliveryMode === value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <Icon
                        size={22}
                        className={form.deliveryMode === value ? "text-primary" : "text-muted-foreground"}
                      />
                      <p className="font-semibold text-foreground mt-3">{label}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
                    </button>
                  ))}
                </div>
                {errors.deliveryMode && (
                  <p className="text-xs text-destructive mt-2">{errors.deliveryMode}</p>
                )}

                {form.deliveryMode === "livraison" && (
                  <div className="mt-5">
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Adresse de livraison *
                    </label>
                    <div className="relative">
                      <MapPin
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                      />
                      <input
                        type="text"
                        value={form.adresse}
                        onChange={(e) => update("adresse", e.target.value)}
                        placeholder="12 rue de la Paix, 75001 Paris"
                        className={cn(
                          "w-full pl-10 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                          errors.adresse ? "border-destructive" : "border-input"
                        )}
                      />
                    </div>
                    {errors.adresse && <p className="text-xs text-destructive mt-1">{errors.adresse}</p>}
                  </div>
                )}
              </div>

              {/* Quand */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock size={16} className="text-primary" />
                  </div>
                  Quand souhaitez-vous commander ? *
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { value: "now", label: "Maintenant", desc: "Dès que possible" },
                    { value: "later", label: "Planifier", desc: "Choisir une date et heure" },
                  ].map(({ value, label, desc }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => update("whenMode", value)}
                      className={cn(
                        "p-5 rounded-lg border-2 text-left transition-all",
                        form.whenMode === value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <p className="font-semibold text-foreground">{label}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
                    </button>
                  ))}
                </div>
                {errors.whenMode && (
                  <p className="text-xs text-destructive mt-2">{errors.whenMode}</p>
                )}

                {form.whenMode === "later" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Date *</label>
                      <input
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                          errors.date ? "border-destructive" : "border-input"
                        )}
                      />
                      {errors.date && <p className="text-xs text-destructive mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Heure *</label>
                      <input
                        type="time"
                        value={form.heure}
                        onChange={(e) => update("heure", e.target.value)}
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all",
                          errors.heure ? "border-destructive" : "border-input"
                        )}
                      />
                      {errors.heure && <p className="text-xs text-destructive mt-1">{errors.heure}</p>}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <ArrowLeft size={16} /> Retour au panier
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors shadow-md"
                >
                  Voir le récapitulatif <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* ═══════════════════════════════════════════════════════════════ */}
          {/* STEP 3 — Récapitulatif                                        */}
          {/* ═══════════════════════════════════════════════════════════════ */}
          {step === 3 && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-card border border-border rounded-lg overflow-hidden mb-5">
                {/* Header */}
                <div className="bg-primary/5 border-b border-border px-6 py-4 flex items-center gap-3">
                  <CheckCircle size={22} className="text-primary" />
                  <h2 className="text-xl font-semibold text-foreground">Récapitulatif de commande</h2>
                </div>

                {/* Client info */}
                <div className="px-6 py-5 border-b border-border">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Informations client
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Nom complet</p>
                      <p className="font-semibold text-foreground mt-0.5">
                        {form.prenom} {form.nom.toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Téléphone</p>
                      <p className="font-semibold text-foreground mt-0.5">{form.telephone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Mode</p>
                      <p className="font-semibold text-foreground mt-0.5">
                        {form.deliveryMode === "livraison" ? "🚚 Livraison" : "🏠 Click & Collect"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Quand</p>
                      <p className="font-semibold text-foreground mt-0.5">
                        {form.whenMode === "now"
                          ? "Dès que possible"
                          : `${form.date} à ${form.heure}`}
                      </p>
                    </div>
                    {form.adresse && (
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground">Adresse de livraison</p>
                        <p className="font-semibold text-foreground mt-0.5">{form.adresse}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div className="px-6 py-5 border-b border-border">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Articles commandés
                  </h3>
                  <div className="space-y-2.5">
                    {items.map((item) => {
                      const unitPrice = getItemPrice(item.price)
                      return (
                        <div key={item.id} className="flex justify-between items-center">
                          <div>
                            <span className="text-foreground font-medium">{item.name}</span>
                            <span className="text-muted-foreground text-sm"> ×{item.quantity}</span>
                          </div>
                          <span className="font-semibold text-foreground">
                            {unitPrice * item.quantity}€
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Totals */}
                <div className="px-6 py-5">
                  <div className="space-y-2">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Sous-total</span>
                      <span>{totalPrice}€</span>
                    </div>
                    {form.deliveryMode === "livraison" && (
                      <div className="flex justify-between text-muted-foreground">
                        <span>Livraison (estimé)</span>
                        <span>~{deliveryFee}€</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-bold text-foreground pt-3 border-t border-border">
                      <span>Total estimé</span>
                      <span className="text-primary">{grandTotal}€</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp notice */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-green-900 flex items-start gap-2">
                  <MessageCircle size={16} className="mt-0.5 shrink-0 text-green-600" />
                  En cliquant sur « Envoyer la commande », vous serez redirigé vers WhatsApp.
                  Notre équipe confirmera votre commande et le délai dès que possible.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  <ArrowLeft size={16} /> Modifier
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-lg text-base"
                >
                  <MessageCircle size={22} />
                  Envoyer la commande sur WhatsApp
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}