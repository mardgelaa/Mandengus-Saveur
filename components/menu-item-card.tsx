"use client"

import { Plus, Minus, Check } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface MenuItemCardProps {
  id: string
  name: string
  price: string
  description: string
  highlight?: boolean
  category: string
}

export function MenuItemCard({ id, name, price, description, highlight, category }: MenuItemCardProps) {
  const { items, addItem, updateQuantity } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  
  const cartItem = items.find(item => item.id === id)
  const quantity = cartItem?.quantity || 0

  const handleAdd = () => {
    addItem({ id, name, price, category })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1000)
  }

  const handleDecrease = () => {
    if (quantity > 0) {
      updateQuantity(id, quantity - 1)
    }
  }

  const handleIncrease = () => {
    updateQuantity(id, quantity + 1)
  }

  return (
    <div 
      className={cn(
        "p-6 rounded-lg border transition-all hover:shadow-lg group",
        highlight 
          ? "bg-primary/5 border-primary/20 hover:border-primary/40" 
          : "bg-card border-border hover:border-primary/20"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
          {name}
          {highlight && (
            <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-medium">
              Populaire
            </span>
          )}
        </h3>
        <span className="text-lg font-semibold text-primary whitespace-nowrap ml-4">
          {price}
        </span>
      </div>
      <p className="text-muted-foreground mb-4">{description}</p>
      
      {/* Add to cart controls */}
      <div className="flex items-center justify-end gap-2">
        {quantity > 0 ? (
          <div className="flex items-center gap-2 bg-secondary rounded-full px-2 py-1">
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-background hover:bg-primary/10 transition-colors text-foreground"
              aria-label="Diminuer la quantité"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-semibold text-foreground">
              {quantity}
            </span>
            <button
              onClick={handleIncrease}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              aria-label="Augmenter la quantité"
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all",
              justAdded
                ? "bg-green-600 text-white"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {justAdded ? (
              <>
                <Check size={18} />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <Plus size={18} />
                <span>Ajouter</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
