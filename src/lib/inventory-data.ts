import { PlaceHolderImages } from './placeholder-images';

export type StockStatus = 'ok' | 'low' | 'out';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  onHand: number;
  rop: number; // Reorder Point
  leadTime: number; // in days
  supplier: string;
  lastReceived: string;
  imageUrl: string;
  imageHint: string;
  status: StockStatus;
  revenue: number;
  profit: number;
  velocity: number;
  score: number;
}

const getStatus = (onHand: number, rop: number): StockStatus => {
  if (onHand === 0) return 'out';
  if (onHand <= rop) return 'low';
  return 'ok';
};

const rawData = [
  // Top Ranked
  { id: '1', name: 'Cold Brew 250ml', sku: 'BEV-00102', category: 'Beverages', onHand: 150, rop: 50, leadTime: 2, supplier: 'Global Beverages', lastReceived: '2024-07-20', revenue: 1580, profit: 820, velocity: 12.5, score: 98 },
  { id: '2', name: 'Greek Yogurt 500g', sku: 'DAI-00129', category: 'Dairy', onHand: 80, rop: 40, leadTime: 3, supplier: 'Dairy Farms Inc.', lastReceived: '2024-07-19', revenue: 1450, profit: 650, velocity: 9.2, score: 96 },
  { id: '3', name: 'Multigrain Bread', sku: 'BAK-00322', category: 'Bakery', onHand: 60, rop: 30, leadTime: 1, supplier: 'Local Bakery Co.', lastReceived: '2024-07-21', revenue: 1390, profit: 700, velocity: 15.1, score: 95 },
  { id: '4', name: 'Premium Coffee Beans 1kg', sku: 'BEV-00101', category: 'Beverages', onHand: 75, rop: 25, leadTime: 5, supplier: 'Artisan Roasters', lastReceived: '2024-07-15', revenue: 1250.50, profit: 560.20, velocity: 8.5, score: 95 },
  { id: '5', name: 'Iced Coffee 330ml', sku: 'BEV-00456', category: 'Beverages', onHand: 90, rop: 60, leadTime: 2, supplier: 'Global Beverages', lastReceived: '2024-07-20', revenue: 1100.00, profit: 480.00, velocity: 22.2, score: 92 },
  
  // Seasonal
  { id: '6', name: 'Fruit Cake', sku: 'BAK-00500', category: 'Bakery', onHand: 20, rop: 10, leadTime: 7, supplier: 'Holiday Treats', lastReceived: '2023-12-15', revenue: 500, profit: 250, velocity: 2.1, score: 60 },

  // Other items
  { id: '7', name: 'A2 Milk 1L', sku: 'DAI-00128', category: 'Dairy', onHand: 8, rop: 20, leadTime: 3, supplier: 'Dairy Farms Inc.', lastReceived: '2024-07-19', revenue: 980.75, profit: 350.50, velocity: 18.3, score: 88 },
  { id: '8', name: 'Organic Bread Loaf', sku: 'BAK-00321', category: 'Bakery', onHand: 15, rop: 25, leadTime: 1, supplier: 'Local Bakery Co.', lastReceived: '2024-07-21', revenue: 850.20, profit: 400.10, velocity: 21.3, score: 85 },
  { id: '9', name: 'Avocado (Single)', sku: 'PRO-00987', category: 'Produce', onHand: 5, rop: 40, leadTime: 4, supplier: 'Fresh Produce Dist.', lastReceived: '2024-07-18', revenue: 600.00, profit: 250.00, velocity: 35.0, score: 70 },
  { id: '10', name: 'Cheddar Cheese 200g', sku: 'DAI-00210', category: 'Dairy', onHand: 18, rop: 30, leadTime: 4, supplier: 'Dairy Farms Inc.', lastReceived: '2024-07-19', revenue: 720, profit: 310, velocity: 14, score: 82 },
  { id: '11', name: 'Potato Chips 150g', sku: 'SNA-00015', category: 'Snacks', onHand: 120, rop: 100, leadTime: 3, supplier: 'SnackCo', lastReceived: '2024-07-20', revenue: 550, profit: 220, velocity: 40, score: 75 },
  { id: '12', name: 'Organic Apples (bag)', sku: 'PRO-00100', category: 'Produce', onHand: 35, rop: 30, leadTime: 5, supplier: 'Fresh Produce Dist.', lastReceived: '2024-07-18', revenue: 680, profit: 290, velocity: 11, score: 78 },
  { id: '13', name: 'Sparkling Water 1L', sku: 'BEV-00501', category: 'Beverages', onHand: 2, rop: 50, leadTime: 2, supplier: 'Global Beverages', lastReceived: '2024-07-20', revenue: 480, profit: 190, velocity: 30, score: 68 },
  { id: '14', name: 'Almond Butter 300g', sku: 'SNA-00201', category: 'Snacks', onHand: 40, rop: 20, leadTime: 6, supplier: 'HealthyEats', lastReceived: '2024-07-17', revenue: 810, profit: 380, velocity: 8, score: 86 },
  { id: '15', name: 'Whole Chicken', sku: 'PRO-01500', category: 'Produce', onHand: 9, rop: 15, leadTime: 2, supplier: 'Butcher Block', lastReceived: '2024-07-21', revenue: 910, profit: 410, velocity: 7, score: 89 },
  { id: '16', name: 'Baguette', sku: 'BAK-00110', category: 'Bakery', onHand: 0, rop: 20, leadTime: 1, supplier: 'Local Bakery Co.', lastReceived: '2024-07-21', revenue: 430, profit: 210, velocity: 28, score: 65 },
  { id: '17', name: 'Kombucha 330ml', sku: 'BEV-00800', category: 'Beverages', onHand: 60, rop: 40, leadTime: 4, supplier: 'Arisan Roasters', lastReceived: '2024-07-18', revenue: 990, profit: 450, velocity: 16, score: 91 },
  { id: '18', name: 'Dark Chocolate Bar', sku: 'SNA-00300', category: 'Snacks', onHand: 85, rop: 60, leadTime: 5, supplier: 'SnackCo', lastReceived: '2024-07-19', revenue: 620, profit: 300, velocity: 25, score: 80 },
  { id: '19', name: 'Free-range Eggs (12)', sku: 'DAI-00300', category: 'Dairy', onHand: 22, rop: 25, leadTime: 3, supplier: 'Dairy Farms Inc.', lastReceived: '2024-07-20', revenue: 780, profit: 350, velocity: 19, score: 84 },
  { id: '20', name: 'Bananas (bunch)', sku: 'PRO-00500', category: 'Produce', onHand: 150, rop: 100, leadTime: 2, supplier: 'Fresh Produce Dist.', lastReceived: '2024-07-21', revenue: 920, profit: 420, velocity: 50, score: 90 },
  { id: '21', name: 'Sourdough Bread', sku: 'BAK-00325', category: 'Bakery', onHand: 4, rop: 15, leadTime: 1, supplier: 'Local Bakery Co.', lastReceived: '2024-07-21', revenue: 580, profit: 290, velocity: 22, score: 77 },
  { id: '22', name: 'Oat Milk 1L', sku: 'DAI-00135', category: 'Dairy', onHand: 7, rop: 30, leadTime: 4, supplier: 'Global Beverages', lastReceived: '2024-07-19', revenue: 880, profit: 400, velocity: 17, score: 87 },
  { id: '23', name_long: 'Plant-based Burger Patties', sku: 'PRO-01550', name: 'Plant-based Patties', category: 'Produce', onHand: 33, rop: 20, leadTime: 5, supplier: 'HealthyEats', lastReceived: '2024-07-18', revenue: 1050, profit: 500, velocity: 10, score: 93 },
];

// Assign placeholder images to the raw data
const imageMap: { [key: string]: number } = {
  'Beverages': 1,
  'Dairy': 0,
  'Bakery': 3,
  'Produce': 4,
  'Snacks': 6,
};

const assignedImageData = rawData.map((item, index) => {
    let imageIndex;
    if(item.name.toLowerCase().includes('coffee bean')) imageIndex = 2;
    else if(item.name.toLowerCase().includes('iced coffee')) imageIndex = 1;
    else if(item.name.toLowerCase().includes('cold brew')) imageIndex = 7;
    else if(item.name.toLowerCase().includes('yogurt')) imageIndex = 8;
    else if(item.name.toLowerCase().includes('cake')) imageIndex = 11;
    else if(item.name.toLowerCase().includes('bread')) imageIndex = 3;
    else {
        imageIndex = imageMap[item.category] ?? index % PlaceHolderImages.length;
    }

    const placeholder = PlaceHolderImages[imageIndex];
    return {
        ...item,
        status: getStatus(item.onHand, item.rop),
        imageUrl: placeholder.imageUrl,
        imageHint: placeholder.imageHint,
    }
});


export const inventoryData: InventoryItem[] = assignedImageData;

// Function to generate seasonality data for a product
export const getSeasonalityData = (sku: string) => {
    let base = Math.floor(Math.random() * 200) + 100;
    let peaks: { [key: number]: number } = {};

    if (sku === 'BEV-00456') { // Iced Coffee
        peaks = { 4: 2, 5: 2.5, 6: 2.5 }; // May, June, July
        base = 150;
    } else if (sku === 'BAK-00500') { // Fruit Cake
        peaks = { 10: 2, 11: 3, 0: 2 }; // Nov, Dec, Jan
        base = 50;
    }

    return Array.from({ length: 12 }, (_, i) => {
        const multiplier = peaks[i] || (Math.random() * 0.5 + 0.8); // random fluctuation for others
        return {
            month: new Date(0, i).toLocaleString('default', { month: 'short' }),
            forecast: Math.floor(base * multiplier),
        }
    });
};

export const getSeasonalityInsight = (sku: string): string => {
    const product = inventoryData.find(p => p.sku === sku);
    if (!product) return "No specific insight for this product.";

    if (sku === 'BEV-00456') {
        return `Sales for <span class="font-semibold text-text-strong">${product.name}</span> show strong seasonality, peaking in the warmer months (May - Jul). Consider increasing stock levels and running promotions during this period to maximize revenue.`;
    }
    if (sku === 'BAK-00500') {
        return `Sales for <span class="font-semibold text-text-strong">${product.name}</span> are highly seasonal, peaking during the holiday season (Nov - Dec). Plan procurement and marketing campaigns accordingly.`;
    }

    return `Sales for <span class="font-semibold text-text-strong">${product.name}</span> appear to be relatively stable year-round, with minor fluctuations. Focus on maintaining consistent stock levels.`;
};
