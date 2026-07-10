import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { items } = await request.json();
    if (!items || items.length < 2) {
      return NextResponse.json({ error: "Select at least 2 items to mix and match" }, { status: 400 });
    }

    const combinations = [
      {
        comboId: "combo_1",
        name: "Stylist Formula 1",
        score: Math.floor(Math.random() * 12) + 85,
        description: `Combining ${items.slice(0, 3).join(' and ')} creates a gorgeous layered contrast. Perfect for semi-formal gatherings.`,
        stylingTip: "Add a cream-colored bag or gold hoop earrings to tie the color scheme together."
      },
      {
        comboId: "combo_2",
        name: "Stylist Formula 2",
        score: Math.floor(Math.random() * 10) + 84,
        description: `Pairing ${items[0]} and ${items[1] || 'heels'} gives a long, minimalist aesthetic suitable for fine-dining.`,
        stylingTip: "Wear a structured watch or simple gold chain necklace."
      }
    ];

    return NextResponse.json({
      selectedItems: items,
      combinations
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
