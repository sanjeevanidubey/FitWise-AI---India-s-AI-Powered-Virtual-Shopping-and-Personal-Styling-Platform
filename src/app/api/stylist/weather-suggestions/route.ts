import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tempStr = searchParams.get('temp') || '28';
  const condition = (searchParams.get('condition') || 'Sunny').toLowerCase();
  const temp = parseFloat(tempStr);

  let suggestions: any[] = [];
  let tip = '';

  if (condition === 'rainy') {
    suggestions = [
      { item: "Chiffon Quick-Dry Kurti", reason: "Lightweight and fast-drying fabric for monsoons." },
      { item: "Waterproof Cropped Trousers", reason: "Prevents mud splatter while keeping a chic ankle length." },
      { item: "Jelly Flats / Slides", reason: "Chic, water-resistant footwear." }
    ];
    tip = "Accessorize with a pastel-colored transparent umbrella and keep jewelry minimalist.";
  } else if (condition === 'cold') {
    suggestions = [
      { item: "Kashmiri Woolen Kurti", reason: "Provides elegant, natural warmth." },
      { item: "Tailored Blazer Layer", reason: "Adds structured luxury layering to keep cozy." },
      { item: "Leather Ankle Boots", reason: "Protects against cold while lengthening your stance." }
    ];
    tip = "Layer with a soft pashmina shawl in lavender or beige accents.";
  } else {
    // Sunny / Humid / Hot
    suggestions = [
      { item: "Mulmul Cotton Kurti", reason: "Extremely breathable fabric for hot and humid Indian summers." },
      { item: "Linen Palazzo Pants", reason: "Wide-leg cut allows maximum airflow and comfort." },
      { item: "Open-toe Leather Sandals", reason: "Keeps your feet cool while maintaining an elegant aesthetic." }
    ];
    tip = "Stick to pastel creams and soft pinks to reflect heat and stay fresh.";
  }

  return NextResponse.json({
    temperature: `${temp}°C`,
    condition,
    outfitSuggestions: suggestions,
    stylingTip: tip
  });
}
