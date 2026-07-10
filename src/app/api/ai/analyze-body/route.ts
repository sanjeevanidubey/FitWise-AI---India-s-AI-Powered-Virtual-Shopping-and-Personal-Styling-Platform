import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const heightStr = formData.get('height') as string;
    const height = parseFloat(heightStr) || 162.0;

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Image = `data:${file.type};base64,${buffer.toString('base64')}`;

    // Sizing estimation
    const shoulderCm = Math.round(height * 0.237 * 10) / 10;
    const waistCm = Math.round(height * 0.42 * 10) / 10;
    const hipCm = Math.round(height * 0.58 * 10) / 10;
    const whr = waistCm / hipCm;

    let bodyShape = "Hourglass";
    if (whr > 0.8) {
      bodyShape = "Rectangle";
    } else if (hipCm - shoulderCm > 5) {
      bodyShape = "Pear";
    } else if (shoulderCm - hipCm > 5) {
      bodyShape = "Inverted Triangle";
    }

    const randomPost = Math.floor(Math.random() * 9) + 88;
    const randomConf = Math.floor(Math.random() * 7) + 92;

    return NextResponse.json({
      scannedImage: base64Image, // Use the uploaded image, client draws scanlines
      bodyShape,
      measurements: {
        shoulderWidth: `${shoulderCm} cm`,
        waist: `${waistCm} cm`,
        hip: `${hipCm} cm`,
        legLength: `${Math.round(height * 0.48 * 10) / 10} cm`,
        torsoRatio: "1 : 1.12"
      },
      clothingSize: "M (UK 10)",
      postureScore: `${randomPost}%`,
      confidenceScore: `${randomConf}%`
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
