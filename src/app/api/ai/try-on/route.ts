import { NextResponse } from 'next/server';

const GARMENTS: Record<string, { name: string; color: string; type: string; desc: string }> = {
  "pink_kurti": {
    name: "Rose Petal Kurti",
    color: "#C88D94",
    type: "top",
    desc: "Elegant cotton kurti with neck embroidery"
  },
  "black_blazer": {
    name: "Empress Black Blazer",
    color: "#1A1A1A",
    type: "outerwear",
    desc: "Structured wool blazer with golden buttons"
  },
  "blue_saree": {
    name: "Royal Indigo Saree",
    color: "#2A52BE",
    type: "full",
    desc: "Banarasi silk saree with traditional borders"
  },
  "cream_dress": {
    name: "Ivory Sunlit Dress",
    color: "#FFFDD0",
    type: "full",
    desc: "Linen summer dress with side slit"
  },
  "beige_pants": {
    name: "Sahara Linen Trousers",
    color: "#E1C699",
    type: "bottom",
    desc: "Wide-leg pleated linen pants"
  }
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const userImage = formData.get('user_image') as File;
    const garmentId = formData.get('garment_id') as string;

    if (!userImage || !garmentId) {
      return NextResponse.json({ error: "Missing image or garment ID" }, { status: 400 });
    }

    const garment = GARMENTS[garmentId];
    if (!garment) {
      return NextResponse.json({ error: `Garment ${garmentId} not found` }, { status: 400 });
    }

    const buffer = Buffer.from(await userImage.arrayBuffer());
    const base64UserImage = `data:${userImage.type};base64,${buffer.toString('base64')}`;

    // Define overlays depending on garment type
    let overlaySvg = '';
    const color = garment.color;

    if (garment.type === 'top') {
      // Kurti shape overlay
      overlaySvg = `
        <polygon points="140,180 260,180 288,252 288,380 248,380 248,450 152,450 152,380 112,380 112,252" 
          fill="${color}" opacity="0.8" stroke="#ffffff" stroke-width="2" stroke-linejoin="round" />
        <path d="M 170,180 A 30,30 0 0,0 230,180 Z" fill="#FAF9F6" opacity="0.9" />
      `;
    } else if (garment.type === 'outerwear') {
      // Blazer shape with lapels
      overlaySvg = `
        <polygon points="136,168 264,168 280,270 256,410 144,410 120,270" 
          fill="${color}" opacity="0.85" stroke="#ffffff" stroke-width="2" />
        <!-- Lapels -->
        <polygon points="160,168 200,280 180,280" fill="#ffffff" opacity="0.25" />
        <polygon points="240,168 200,280 220,280" fill="#ffffff" opacity="0.25" />
        <!-- Gold Buttons -->
        <circle cx="185" cy="310" r="4" fill="#D4AF37" />
        <circle cx="215" cy="310" r="4" fill="#D4AF37" />
        <circle cx="185" cy="340" r="4" fill="#D4AF37" />
        <circle cx="215" cy="340" r="4" fill="#D4AF37" />
      `;
    } else if (garment.type === 'full' && garment.name.includes('Saree')) {
      // Saree drape shape
      overlaySvg = `
        <polygon points="140,168 260,168 288,330 312,540 88,540 112,330" 
          fill="${color}" opacity="0.82" stroke="#FAF9F6" stroke-width="1.5" />
        <!-- Gold border diagonal stripe -->
        <path d="M 140,168 L 312,540 M 150,168 L 322,540" stroke="#D4AF37" stroke-width="8" opacity="0.9" />
      `;
    } else if (garment.type === 'full') {
      // Dress
      overlaySvg = `
        <polygon points="144,180 256,180 270,300 290,520 110,520 130,300" 
          fill="${color}" opacity="0.8" stroke="#ffffff" stroke-width="2" />
      `;
    } else {
      // Bottoms / Pants
      overlaySvg = `
        <polygon points="152,320 248,320 260,530 210,530 200,380 190,530 140,530" 
          fill="${color}" opacity="0.8" stroke="#ffffff" stroke-width="2" />
      `;
    }

    // Construct SVG container
    const svgContent = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="100%" height="100%">
        <image href="${base64UserImage}" width="400" height="600" preserveAspectRatio="xMidYMid slice" />
        <g transform="translate(0, 0)">
          ${overlaySvg}
        </g>
      </svg>
    `;

    // Encode SVG to base64 Data URL
    const base64Svg = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;

    return NextResponse.json({
      tryOnImage: base64Svg,
      garmentName: garment.name,
      garmentDescription: garment.desc
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
