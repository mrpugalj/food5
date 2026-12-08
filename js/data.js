/* =========================================================
   NARANZA GROUPS – STORE DATA
   Edit prices, products, plans and the WhatsApp number here.
   ========================================================= */

// WhatsApp order number (country code + number, digits only)
const WHATSAPP = '919488336294';
const WHATSAPP_DISPLAY = '+91 94883 36294';

// Free delivery threshold (₹)
const FREE_DELIVERY = 499;

// Discount given when an order is placed as a monthly subscription (%)
const SUB_DISCOUNT = 10;

const CATEGORIES = [
  {id:'millets',  name:'Millets & Health Mix', img:'images/ragi-choco-porridge.jpg'},
  {id:'breakfast',name:'Millet Breakfast',     img:'images/millet-muesli.jpg'},
  {id:'nuts',     name:'Dry Fruits & Seeds',   img:'images/dry-fruits.jpg'},
  {id:'bowls',    name:'Fresh Healthy Bowls',  img:'images/salad-bowl.jpg'},
  {id:'protein',  name:'Protein Meals',        img:'images/protein-bowl.jpg'},
  {id:'juices',   name:'Fresh Juices',         img:'images/apple-juice.jpg'}
];

// id must be unique. mrp is optional (shows as strike-through price)
const PRODUCTS = [
  {id:'p1', cat:'millets',  name:'Multi-Millet Health Mix',          size:'500 g',  price:299, mrp:349, img:'images/ragi-choco-porridge.jpg', featured:true, tag:'Bestseller',
   desc:'Roasted ragi, bajra, jowar, foxtail millet, sprouted green gram, almonds and cardamom. Mix with warm milk or water for a filling drink.'},
  {id:'p2', cat:'millets',  name:'Ragi Choco Millet Porridge Mix',   size:'400 g',  price:249, mrp:289, img:'images/ragi-choco-porridge.jpg', featured:true, tag:'Kids love it',
   desc:'Sprouted ragi with cocoa and jaggery. Ready in 5 minutes – top with banana and nuts.'},
  {id:'p3', cat:'millets',  name:'Sprouted Ragi Malt',               size:'500 g',  price:219, img:'images/ragi-choco-porridge.jpg',
   desc:'Stone-ground sprouted finger millet. Rich in calcium and iron. No sugar added.'},
  {id:'p4', cat:'breakfast',name:'Millet Muesli – Berries & Nuts',   size:'400 g',  price:329, mrp:379, img:'images/millet-muesli.jpg', featured:true,
   desc:'Millet flakes, oats, almonds and dried berries. Add milk, curd or fruit.'},
  {id:'p5', cat:'breakfast',name:'Foxtail Millet Flakes',            size:'500 g',  price:179, img:'images/millet-flakes.jpg',
   desc:'Thin flakes that cook in minutes – great for upma, poha or porridge.'},
  {id:'p6', cat:'nuts',     name:'Premium Dry Fruits & Nuts Mix',    size:'250 g',  price:399, mrp:449, img:'images/dry-fruits.jpg', featured:true,
   desc:'Almonds, cashews, walnuts, pistachios and hazelnuts. A handful a day.'},
  {id:'p7', cat:'nuts',     name:'Chia Seeds',                       size:'200 g',  price:149, img:'images/chia-seeds.jpg',
   desc:'Soak in water or milk. Fibre and omega-3 for smoothies and puddings.'},
  {id:'p8', cat:'nuts',     name:'Super Seeds Mix',                  size:'200 g',  price:189, img:'images/seeds-mix.jpg',
   desc:'Flax, pumpkin, sunflower, chia and sesame – sprinkle on anything.'},
  {id:'p9', cat:'bowls',    name:'Rainbow Veg Salad Bowl',           size:'1 bowl', price:169, img:'images/salad-bowl.jpg', featured:true, tag:'Fresh daily',
   desc:'Lettuce, red cabbage, carrot, cucumber, tomato and sesame dressing.'},
  {id:'p10',cat:'bowls',    name:'Fresh Fruit Bowl',                 size:'1 bowl', price:129, img:'images/fruit-bowl.jpg',
   desc:'Seasonal fruits with kiwi, orange, berries and mint.'},
  {id:'p11',cat:'bowls',    name:'Curd Granola Berry Bowl',          size:'1 bowl', price:149, img:'images/yogurt-bowl.jpg', featured:true,
   desc:'Thick curd, millet granola, berries and honey.'},
  {id:'p12',cat:'protein',  name:'Grilled Chicken Millet Bowl',      size:'1 bowl', price:249, img:'images/protein-bowl.jpg', featured:true,
   desc:'Grilled chicken, foxtail millet rice, sweet potato, corn and veggies.'},
  {id:'p13',cat:'protein',  name:'Boiled Egg Protein Pack',          size:'4 eggs', price:79,  img:'images/boiled-eggs.jpg',
   desc:'Four soft-boiled country eggs with pepper & salt sachet.'},
  {id:'p14',cat:'protein',  name:'Keto Power Plate',                 size:'1 plate',price:299, img:'images/keto-plate.jpg',
   desc:'Grilled fish, avocado, veggies, nuts and berries.'},
  {id:'p15',cat:'juices',   name:'Kiwi Chia Cooler',                 size:'300 ml', price:119, img:'images/kiwi-cooler.jpg', featured:true,
   desc:'Fresh kiwi, mint and soaked chia. No added sugar.'},
  {id:'p16',cat:'juices',   name:'Fresh Apple Juice',                size:'300 ml', price:99,  img:'images/apple-juice.jpg',
   desc:'Cold-pressed apples, served chilled.'}
];

// Monthly subscription plans
const PLANS = [
  {id:'s1', name:'Health Mix Monthly Pack', price:799, per:'month', img:'images/ragi-choco-porridge.jpg',
   note:'Delivered once a month',
   items:['Multi-Millet Health Mix 500 g','Millet Muesli 400 g','Dry Fruits & Nuts Mix 250 g','Chia Seeds 200 g','Save ₹377 every month']},
  {id:'s2', name:'Daily Fresh Bowl Plan', price:3499, per:'month', img:'images/salad-bowl.jpg', popular:true,
   note:'26 deliveries · Mon–Sat',
   items:['One fresh bowl every day','Salad, fruit & curd bowls on rotation','Morning or evening delivery','Pause anytime on WhatsApp']},
  {id:'s3', name:'Fit Protein Plan', price:4999, per:'month', img:'images/protein-bowl.jpg',
   note:'26 deliveries · Mon–Sat',
   items:['Chicken millet bowl or egg pack daily','One fresh juice every day','High protein, low oil','Free diet check-in on WhatsApp']},
  {id:'s4', name:'Family Millet Box', price:1499, per:'month', img:'images/ragi-choco-porridge.jpg',
   note:'Delivered twice a month',
   items:['2 × Multi-Millet Health Mix','2 × Ragi Choco Porridge Mix','Foxtail Millet Flakes','Super Seeds Mix','Free delivery']}
];
