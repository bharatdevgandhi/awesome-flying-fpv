import { NextRequest, NextResponse } from 'next/server';
import { scrapeBlinkitProduct } from '@/lib/scraper';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    const product = await scrapeBlinkitProduct(url);

    return NextResponse.json(product);
  } catch (error) {
    console.error('Scraping error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to scrape product' },
      { status: 500 }
    );
  }
}
