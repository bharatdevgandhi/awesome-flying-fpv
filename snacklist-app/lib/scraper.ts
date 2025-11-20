import axios from 'axios';
import * as cheerio from 'cheerio';
import { BlinkitProduct } from '@/types';

export async function scrapeBlinkitProduct(url: string): Promise<BlinkitProduct> {
  try {
    // Validate URL
    if (!url.includes('blinkit.com')) {
      throw new Error('Invalid Blinkit URL');
    }

    // Fetch the page
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    const $ = cheerio.load(response.data);

    // Extract product information
    // Note: These selectors might need to be adjusted based on Blinkit's current HTML structure
    let name = '';
    let price = 0;
    let imageUrl = '';

    // Try multiple selectors for product name
    name = $('h1.Product__UpdatedTitle-sc-11dk8zk-9').first().text().trim() ||
           $('h1[class*="Title"]').first().text().trim() ||
           $('meta[property="og:title"]').attr('content') || '';

    // Try multiple selectors for price
    const priceText = $('div.Product__UpdatedPriceAndAtcContainer-sc-11dk8zk-10 div').first().text().trim() ||
                      $('div[class*="Price"]').first().text().trim() ||
                      $('meta[property="product:price:amount"]').attr('content') || '0';

    // Extract numeric value from price string (e.g., "₹99" -> 99)
    const priceMatch = priceText.match(/[\d,]+\.?\d*/);
    if (priceMatch) {
      price = parseFloat(priceMatch[0].replace(/,/g, ''));
    }

    // Try multiple selectors for image
    imageUrl = $('img.Product__UpdatedProductImageContainer-sc-11dk8zk-6').first().attr('src') ||
               $('img[class*="ProductImage"]').first().attr('src') ||
               $('meta[property="og:image"]').attr('content') || '';

    // If we couldn't find the information with selectors, try JSON-LD
    if (!name || !price || !imageUrl) {
      const jsonLd = $('script[type="application/ld+json"]').html();
      if (jsonLd) {
        try {
          const data = JSON.parse(jsonLd);
          if (data['@type'] === 'Product') {
            name = name || data.name;
            price = price || parseFloat(data.offers?.price || 0);
            imageUrl = imageUrl || data.image;
          }
        } catch (e) {
          // JSON-LD parsing failed, continue with what we have
        }
      }
    }

    if (!name) {
      throw new Error('Could not extract product name from Blinkit page');
    }

    return {
      name,
      price: price || 0,
      imageUrl: imageUrl || '/placeholder-snack.png'
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch Blinkit page: ${error.message}`);
    }
    throw error;
  }
}
