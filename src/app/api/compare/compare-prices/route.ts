import { NextResponse } from 'next/server';

const PRODUCT_STORES: Record<string, any[]> = {
  "Rose Petal Kurti": [
    { retailer: "Myntra", price: 1299, originalPrice: 2499, discount: "48% OFF", rating: 4.3, delivery: "Delivery by tomorrow", link: "https://www.myntra.com" },
    { retailer: "Ajio", price: 1199, originalPrice: 2199, discount: "45% OFF", rating: 4.1, delivery: "Delivery in 2 days", link: "https://www.ajio.com" },
    { retailer: "Amazon", price: 1250, originalPrice: 2499, discount: "50% OFF", rating: 4.2, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
    { retailer: "Flipkart", price: 1280, originalPrice: 2499, discount: "48% OFF", rating: 4.0, delivery: "Delivery in 3 days", link: "https://www.flipkart.com" },
    { retailer: "Meesho", price: 999, originalPrice: 1999, discount: "50% OFF", rating: 3.8, delivery: "Delivery in 5 days", link: "https://www.meesho.com" }
  ],
  "Empress Black Blazer": [
    { retailer: "Ajio", price: 2499, originalPrice: 4999, discount: "50% OFF", rating: 4.4, delivery: "Delivery in 2 days", link: "https://www.ajio.com" },
    { retailer: "Myntra", price: 2799, originalPrice: 4999, discount: "44% OFF", rating: 4.6, delivery: "Delivery by Saturday", link: "https://www.myntra.com" },
    { retailer: "Amazon", price: 2550, originalPrice: 4999, discount: "49% OFF", rating: 4.3, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
    { retailer: "Flipkart", price: 2399, originalPrice: 4599, discount: "48% OFF", rating: 4.0, delivery: "Delivery in 5 days", link: "https://www.flipkart.com" },
    { retailer: "Meesho", price: 1999, originalPrice: 3999, discount: "50% OFF", rating: 3.7, delivery: "Delivery in 6 days", link: "https://www.meesho.com" }
  ],
  "Royal Indigo Saree": [
    { retailer: "Myntra", price: 3699, originalPrice: 7299, discount: "49% OFF", rating: 4.5, delivery: "Delivery in 3 days", link: "https://www.myntra.com" },
    { retailer: "Ajio", price: 3490, originalPrice: 6999, discount: "50% OFF", rating: 4.3, delivery: "Delivery in 2 days", link: "https://www.ajio.com" },
    { retailer: "Amazon", price: 3500, originalPrice: 7000, discount: "50% OFF", rating: 4.2, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
    { retailer: "Flipkart", price: 3350, originalPrice: 6999, discount: "52% OFF", rating: 4.1, delivery: "Delivery in 4 days", link: "https://www.flipkart.com" },
    { retailer: "Meesho", price: 2999, originalPrice: 5999, discount: "50% OFF", rating: 3.9, delivery: "Delivery in 6 days", link: "https://www.meesho.com" }
  ],
  "Ivory Sunlit Dress": [
    { retailer: "Myntra", price: 1890, originalPrice: 3499, discount: "46% OFF", rating: 4.4, delivery: "Delivery in 2 days", link: "https://www.myntra.com" },
    { retailer: "Ajio", price: 1790, originalPrice: 3499, discount: "48% OFF", rating: 4.2, delivery: "Delivery tomorrow", link: "https://www.ajio.com" },
    { retailer: "Amazon", price: 1850, originalPrice: 3499, discount: "47% OFF", rating: 4.1, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
    { retailer: "Flipkart", price: 1699, originalPrice: 3299, discount: "48% OFF", rating: 3.9, delivery: "Delivery in 4 days", link: "https://www.flipkart.com" },
    { retailer: "Meesho", price: 1450, originalPrice: 2999, discount: "51% OFF", rating: 3.8, delivery: "Delivery in 5 days", link: "https://www.meesho.com" }
  ]
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const itemName = searchParams.get('item_name') || 'Rose Petal Kurti';

  let listings = PRODUCT_STORES[itemName];
  
  if (!listings) {
    // Generate fallback listings
    const basePrice = Math.floor(Math.random() * 2200) + 800;
    listings = [
      { retailer: "Myntra", price: Math.round(basePrice * 0.95), originalPrice: basePrice * 2, discount: "50% OFF", rating: 4.3, delivery: "Delivery in 2 days", link: "https://www.myntra.com" },
      { retailer: "Ajio", price: Math.round(basePrice * 0.90), originalPrice: basePrice * 2, discount: "52% OFF", rating: 4.1, delivery: "Delivery in 3 days", link: "https://www.ajio.com" },
      { retailer: "Amazon", price: basePrice, originalPrice: basePrice * 2, discount: "50% OFF", rating: 4.2, delivery: "Free Prime delivery", link: "https://www.amazon.in" },
      { retailer: "Flipkart", price: Math.round(basePrice * 0.98), originalPrice: basePrice * 2, discount: "49% OFF", rating: 4.0, delivery: "Delivery in 3 days", link: "https://www.flipkart.com" },
      { retailer: "Meesho", price: Math.round(basePrice * 0.80), originalPrice: basePrice * 2, discount: "60% OFF", rating: 3.7, delivery: "Delivery in 5 days", link: "https://www.meesho.com" }
    ];
  }

  const sortedListings = [...listings].sort((a, b) => a.price - b.price);
  const bestDeal = sortedListings[0];

  return NextResponse.json({
    itemName,
    bestPrice: bestDeal.price,
    bestRetailer: bestDeal.retailer,
    listings: sortedListings
  });
}
