export interface MenuItem {
  id: string
  name: string
  price: string
  description: string
  highlight?: boolean
}

export interface MenuCategory {
  title: string
  description: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    title: "Plats Principaux",
    description: "Nos spécialités camerounaises préparées avec soin",
    items: [
      { id: "ndole-boeuf", name: "Ndolé Bœuf", price: "15€", description: "Feuilles amères mijotées avec bœuf tendre et arachides" },
      { id: "ndole-royal", name: "Ndolé Royal (Bœuf + Crevettes)", price: "17€", description: "Notre signature : bœuf et crevettes dans une sauce onctueuse", highlight: true },
      { id: "ndole-poisson", name: "Ndolé Poisson Fumé", price: "17€", description: "Saveurs fumées authentiques du Cameroun" },
      { id: "gombo", name: "Gombo", price: "17€", description: "Sauce gombo traditionnelle, texture unique" },
      { id: "mbongo-porc", name: "Mbongo de Porc", price: "15€", description: "Sauce noire épicée, recette ancestrale" },
    ]
  },
  {
    title: "Grillades au Charbon",
    description: "Cuisson traditionnelle au feu de bois",
    items: [
      { id: "poisson-braise", name: "Poisson Braisé", price: "20€", description: "Poisson entier grillé au charbon, selon grosseur", highlight: true },
      { id: "poulet-braise", name: "Poulet Braisé Entier", price: "20€", description: "Poulet entier au charbon de bois, selon grosseur", highlight: true },
      { id: "porc-braise", name: "Porc Braisé", price: "15€", description: "Porc grillé aux épices africaines" },
      { id: "brochettes-boeuf", name: "Brochettes de Bœuf ×10", price: "15€", description: "Tendres morceaux marinés et grillés" },
      { id: "ailes-poulet", name: "Ailes de Poulet Braisées", price: "11€", description: "Croustillantes et savoureuses" },
      { id: "cuisses-poulet", name: "Cuisses de Poulet Braisées", price: "12€", description: "Juteuses et parfumées" },
    ]
  },
  {
    title: "Petites Faims",
    description: "Entrées et en-cas gourmands",
    items: [
      { id: "poisson-frit", name: "Poisson Frit Sauté aux Légumes", price: "15€", description: "Poisson croustillant, légumes croquants" },
      { id: "crevettes-sautees", name: "Crevettes Sautées", price: "15€", description: "Crevettes fraîches aux épices" },
      { id: "gesiers", name: "Gésiers de Poulet Rôtis", price: "10€", description: "Tendres et savoureux" },
      { id: "tripes", name: "Tripes de Bœuf Sautées", price: "10€", description: "Préparation traditionnelle" },
      { id: "beignets-haricots", name: "Beignets Haricots", price: "11€", description: "Beignets moelleux aux haricots" },
      { id: "beignets-farine", name: "Beignets de Farine ×10", price: "3€", description: "Légers et dorés" },
    ]
  },
  {
    title: "Accompagnements",
    description: "Pour compléter votre repas",
    items: [
      { id: "frites-plantains", name: "Frites de Plantains", price: "4€", description: "Plantains mûrs frits, dorés et sucrés" },
      { id: "plantains-bouillis", name: "Plantains Bouillis", price: "4€", description: "Doux et fondants" },
      { id: "manioc", name: "Manioc", price: "4€", description: "Racine traditionnelle cuite" },
      { id: "batons-manioc", name: "Bâtons de Manioc", price: "4€", description: "Selon disponibilité" },
      { id: "miondos", name: "Miondos", price: "4€", description: "Selon disponibilité" },
      { id: "riz-blanc", name: "Riz Blanc", price: "3€", description: "Riz parfumé nature" },
      { id: "riz-saute", name: "Riz Sauté", price: "5€", description: "Riz sauté aux légumes" },
    ]
  }
]
