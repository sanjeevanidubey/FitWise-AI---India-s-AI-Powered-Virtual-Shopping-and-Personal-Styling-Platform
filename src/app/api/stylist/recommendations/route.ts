import { NextResponse } from 'next/server';

const STYLE_RECOMMENDATIONS: Record<string, any[]> = {
  "Hourglass": [
    { item: "Belted Wrap Kurti", reason: "Accentuates your natural waistline and maintains body balance." },
    { item: "High-Waisted Sahara Trousers", reason: "Emphasizes the waist and flows elegantly over the hips." },
    { item: "Tailored Empress Blazer", reason: "Structured shoulders align perfectly with hourglass curves." }
  ],
  "Pear": [
    { item: "A-line Kurti with Shoulder Detailing", reason: "Adds volume to the shoulders to balance wider hips." },
    { item: "Wide-leg Linen Trousers", reason: "Drapes softly over hips without clinging, creating a longer line." },
    { item: "Pastel Peplum Top", reason: "Draws focus upward to the narrowest part of your waist." }
  ],
  "Rectangle": [
    { item: "Ruffled Floral Dress", reason: "Creates visual curves and softness around the chest and hips." },
    { item: "Cropped Black Blazer", reason: "Defines a visual breakpoint at your waist to create shape." },
    { item: "Saree with Heavy Border", reason: "Adds volume and structure, creating a curved silhouette." }
  ],
  "Inverted Triangle": [
    { item: "V-Neck Flared Dress", reason: "Softens the shoulder line and adds volume to the lower body." },
    { item: "Wide-leg Beige Pants", reason: "Balances broader shoulders with flare at the bottom." },
    { item: "Peplum Kurti", reason: "Creates a flared hip profile to offset shoulder width." }
  ]
};

const COLOR_PALETTES: Record<string, any> = {
  "Wheatish": {
    undertone: "Warm Golden",
    best_colors: ["Rose Gold", "Ivory Cream", "Teal Blue", "Terracotta Peach", "Warm Lavender"],
    reason: "Warm earth tones and soft metallic gold bring out your natural skin glow."
  },
  "Fair": {
    undertone: "Cool Pink",
    best_colors: ["Lilac Lavender", "Emerald Green", "Royal Indigo", "Soft Rose Pink", "Slate Gray"],
    reason: "Cool jewel tones and pastel lavenders complement cool skin pigments."
  },
  "Dusky": {
    undertone: "Rich Bronze",
    best_colors: ["Golden Beige", "Mustard Yellow", "Olive Green", "Burnt Orange", "Deep Indigo"],
    reason: "Rich jewel and saturated warm colors contrast beautifully with deep bronze skin."
  }
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bodyShape = searchParams.get('body_shape') || 'Hourglass';
  const skinTone = searchParams.get('skin_tone') || 'Wheatish';

  const shapeRecs = STYLE_RECOMMENDATIONS[bodyShape] || STYLE_RECOMMENDATIONS["Hourglass"];
  const colorInfo = COLOR_PALETTES[skinTone] || COLOR_PALETTES["Wheatish"];

  const outfitSuggestions = [
    {
      id: "outfit_1",
      name: "The Modern Indowestern Look",
      score: Math.floor(Math.random() * 8) + 90,
      items: {
        top: shapeRecs[0].item,
        bottom: "Cropped Linen Pants",
        footwear: "Rose Gold Juttis",
        bag: "Handwoven Jute Tote",
        accessory: "Minimalist Gold Hoops"
      },
      reasoning: `${shapeRecs[0].reason} Also, the ${colorInfo.best_colors[0]} matches your ${colorInfo.undertone} skin undertone.`,
      metrics: {
        colorHarmony: "96/100",
        bodyCompatibility: "94/100",
        occasionScore: "90/100"
      }
    },
    {
      id: "outfit_2",
      name: "Luxury Casual Silhouette",
      score: Math.floor(Math.random() * 6) + 89,
      items: {
        top: "Silk Cami Top",
        bottom: shapeRecs[1].item,
        footwear: "Leather Slides",
        bag: "Saddle Bag",
        accessory: "Dainty Pendant Necklace"
      },
      reasoning: `${shapeRecs[1].reason} Pairing this with ${colorInfo.best_colors[1]} elevates the visual premium feel.`,
      metrics: {
        colorHarmony: "92/100",
        bodyCompatibility: "95/100",
        occasionScore: "88/100"
      }
    }
  ];

  return NextResponse.json({
    bodyShape,
    skinTone,
    undertone: colorInfo.undertone,
    colorPalette: colorInfo,
    outfits: outfitSuggestions
  });
}
