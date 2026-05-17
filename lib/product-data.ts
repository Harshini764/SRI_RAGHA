'use client'

export type Product = {
  id: number
  name: string
  quantity: string
  price: number
  benefits: string[]
  color: string
  dietary: string[]
  bestseller: boolean
  image: string
}

export type ProductCategory = {
  id: string
  name: string
  description: string
  products: Product[]
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'laddus',
    name: 'Laddus',
    description: 'Homemade millet laddus crafted with pure ghee and organic jaggery',
    products: [
      { id: 1, name: 'Ragi Laddu', quantity: '250 gms', price: 175, benefits: ['High Calcium', 'Energy Booster', 'Organic'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free'], bestseller: true, image: 'Ragi.png' },
      { id: 2, name: 'Jowar Laddu', quantity: '250 gms', price: 200, benefits: ['Protein Rich', 'Iron Boost', 'Natural'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Jowar.png' },
      { id: 3, name: 'Dry Fruits Laddu', quantity: '250 gms', price: 250, benefits: ['Premium', 'Nutrient Dense', 'Tasty'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Dryfruit.png' },
      { id: 4, name: 'Flax Seeds Laddu', quantity: '250 gms', price: 150, benefits: ['High Omega-3', 'Health Booster', 'Organic'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan', 'no-sugar'], bestseller: false, image: 'Flax seeds.png' },
      { id: 5, name: 'Urad Dal Laddu (Sunnundalu)', quantity: '250 gms', price: 200, benefits: ['Protein Rich', 'Traditional', 'Nutritious'], color: 'from-red-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Urad dal.png' },
      { id: 6, name: 'Multi Millet Laddu', quantity: '250 gms', price: 200, benefits: ['Super Grain', 'Balanced', 'Healthy'], color: 'from-orange-100 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Ragi.png' },
      { id: 7, name: 'Rice Bran Laddu', quantity: '250 gms', price: 175, benefits: ['Fiber Rich', 'Antioxidant', 'Pure'], color: 'from-amber-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Ricebrand.png' },
      { id: 8, name: 'Korra Laddu', quantity: '250 gms', price: 200, benefits: ['Gluten Free', 'Tasty', 'Organic'], color: 'from-yellow-200 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Korra.png' },
      { id: 9, name: 'Gond Laddu', quantity: '250 gms', price: 225, benefits: ['Traditional', 'Premium', 'Nutritious'], color: 'from-orange-200 to-amber-300', dietary: ['vegan'], bestseller: false, image: 'Gond.png' },
    ],
  },
  {
    id: 'sweets',
    name: 'Sweets',
    description: 'Homemade sweets made with pure ghee and organic jaggery - no preservatives',
    products: [
      { id: 20, name: 'Kajjikayalu', quantity: '250 gms', price: 200, benefits: ['Traditional', 'Tasty', 'Premium'], color: 'from-red-200 to-orange-300', dietary: [], bestseller: true, image: 'Kajikayalu.jpeg' },
      { id: 21, name: 'Arisalu', quantity: '250 gms', price: 150, benefits: ['Classic', 'Organic', 'Homemade'], color: 'from-orange-200 to-yellow-300', dietary: [], bestseller: true, image: 'Arisalu.jpeg' },
      { id: 22, name: 'Peanut Chikki', quantity: '250 gms', price: 125, benefits: ['Crunchy', 'Protein Boost', 'Tasty'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Penaut chikki.png' },
      { id: 23, name: 'Nuvvula Chikki', quantity: '250 gms', price: 125, benefits: ['Sesame Rich', 'Calcium Boost', 'Natural'], color: 'from-amber-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Sesame chikki.png' },
      { id: 24, name: 'Cashew Chikki', quantity: '250 gms', price: 250, benefits: ['Premium', 'Luxury', 'Crunchy'], color: 'from-orange-300 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Cashew Chikki.jpeg' },
      { id: 25, name: 'Dry Fruits Chikki', quantity: '250 gms', price: 200, benefits: ['Premium Mix', 'Nutrient Rich', 'Luxury'], color: 'from-amber-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'DryFruit Chikki.jpeg' },
    ],
  },
  {
    id: 'savouries',
    name: 'Savouries',
    description: 'Crispy and delicious savory snacks made with authentic recipes',
    products: [
      { id: 40, name: 'Ragi Chekkalu', quantity: '250 gms', price: 150, benefits: ['Crispy', 'Protein Rich', 'Tasty'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Ragi Chakkalu.png' },
      { id: 41, name: 'Jonna Chekkalu', quantity: '250 gms', price: 150, benefits: ['Crunchy', 'Authentic', 'Organic'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Jonna Chakkalu.jpeg' },
      { id: 42, name: 'Korra Chekkalu', quantity: '250 gms', price: 150, benefits: ['Gluten Free', 'Crispy', 'Tasty'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Korra Chakkalu.jpeg' },
      { id: 43, name: 'Biyyam Chekkalu', quantity: '250 gms', price: 125, benefits: ['Rice Based', 'Light', 'Healthy'], color: 'from-yellow-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Chakkalu.png' },
      { id: 44, name: 'Ragi Chekralu', quantity: '250 gms', price: 125, benefits: ['Crunchy', 'Traditional', 'Pure'], color: 'from-red-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Raagi Chekkralu.jpeg' },
      { id: 45, name: 'Jonna Chekralu', quantity: '250 gms', price: 125, benefits: ['Crispy', 'Organic', 'Tasty'], color: 'from-yellow-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Jonna Chekralu.jpeg' },
      { id: 46, name: 'Korra Chekralu', quantity: '250 gms', price: 125, benefits: ['Gluten Free', 'Authentic', 'Pure'], color: 'from-amber-100 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Korra Chekralu.png' },
      { id: 47, name: 'Biyyam Chekralu', quantity: '250 gms', price: 125, benefits: ['Rice Based', 'Crunchy', 'Natural'], color: 'from-orange-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Beyam Chekralu.jpeg' },
      { id: 48, name: 'Chekka Pakodi', quantity: '250 gms', price: 125, benefits: ['Spicy', 'Crunchy', 'Tasty'], color: 'from-red-200 to-orange-300', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Chekka Pakkodi.jpeg' },
    ],
  },
  {
    id: 'flours',
    name: 'Flours & Ravas',
    description: 'Premium flours and semolina for everyday cooking',
    products: [
      { id: 60, name: 'Jowar Flour', quantity: '500 gms', price: 50, benefits: ['Gluten Free', 'Protein Rich', 'Versatile'], color: 'from-yellow-200 to-amber-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Jowar Flour.png' },
      { id: 61, name: 'Jowar Upma Rava', quantity: '500 gms', price: 60, benefits: ['Easy Cook', 'Nutritious', 'Authentic'], color: 'from-yellow-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Jowar Upma Rava.png' },
      { id: 62, name: 'Jowar Idly Rava', quantity: '500 gms', price: 60, benefits: ['Soft', 'Protein Boost', 'Pure'], color: 'from-orange-200 to-yellow-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Jowar idly rava.png' },
      { id: 63, name: 'Ragi Flour', quantity: '500 gms', price: 40, benefits: ['High Calcium', 'Nutritious', 'Pure'], color: 'from-orange-200 to-red-300', dietary: ['gluten-free', 'vegan'], bestseller: true, image: 'Ragi Flour.png' },
      { id: 64, name: 'Ragi Upma Rava', quantity: '500 gms', price: 55, benefits: ['Energy Booster', 'Tasty', 'Healthy'], color: 'from-red-100 to-orange-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Ragi Upma Rava.jpeg' },
      { id: 65, name: 'Ragi Idly Rava', quantity: '500 gms', price: 55, benefits: ['Soft', 'Calcium Rich', 'Organic'], color: 'from-orange-100 to-amber-200', dietary: ['gluten-free', 'vegan'], bestseller: false, image: 'Ragi Idly Rava.png' },
    ],
  },
  {
    id: 'seeds',
    name: 'Roasted Seeds',
    description: 'Premium roasted seeds packed with nutrition',
    products: [
      { id: 80, name: 'Roasted Flax Seeds', quantity: '500 gms', price: 300, benefits: ['Omega-3 Rich', 'Super Food', 'Premium'], color: 'from-amber-200 to-yellow-300', dietary: ['gluten-free', 'vegan', 'no-sugar'], bestseller: false, image: 'Flax.jpeg' },
    ],
  },
]
