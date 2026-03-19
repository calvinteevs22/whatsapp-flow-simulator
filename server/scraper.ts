import * as cheerio from 'cheerio';

// ─── Types ───────────────────────────────────────────────────────

export interface ScrapedImage {
  url: string;
  alt: string;
  source: 'og' | 'product' | 'hero' | 'content';
}

export interface ScrapedProduct {
  name: string;
  description?: string;
  price?: string;
  imageUrl?: string;
  link?: string;
}

export interface ScrapedPage {
  url: string;
  title?: string;
  description?: string;
  siteName?: string;
  images: ScrapedImage[];
  products: ScrapedProduct[];
  headings: string[];
  error?: string;
}

// ─── URL Detection ───────────────────────────────────────────────

const URL_REGEX = /https?:\/\/[^\s<>"{}|\\^`\[\]]+/gi;

export function extractUrls(text: string): string[] {
  const matches = text.match(URL_REGEX) || [];
  const unique = [...new Set(matches)];
  return unique.slice(0, 3);
}

// ─── Single Page Scraper ─────────────────────────────────────────

export async function scrapePage(url: string): Promise<ScrapedPage> {
  const page: ScrapedPage = { url, images: [], products: [], headings: [] };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; FlowBuilderBot/1.0)',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });

    clearTimeout(timeout);

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
      page.error = 'Non-HTML response';
      return page;
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // ── Metadata ──
    page.title = $('meta[property="og:title"]').attr('content')
      || $('title').text().trim()
      || undefined;

    page.description = $('meta[property="og:description"]').attr('content')
      || $('meta[name="description"]').attr('content')
      || undefined;

    page.siteName = $('meta[property="og:site_name"]').attr('content')
      || undefined;

    // ── Images ──
    const seenUrls = new Set<string>();

    const addImage = (rawUrl: string, alt: string, source: ScrapedImage['source']) => {
      if (page.images.length >= 15) return;
      if (!rawUrl || rawUrl.startsWith('data:') || rawUrl.includes('.svg') || rawUrl.length < 10) return;

      let resolved: string;
      try {
        resolved = new URL(rawUrl, url).href;
      } catch {
        return;
      }

      if (seenUrls.has(resolved)) return;
      seenUrls.add(resolved);
      page.images.push({ url: resolved, alt: alt.trim(), source });
    };

    // OG images
    $('meta[property="og:image"]').each((_, el) => {
      addImage($(el).attr('content') || '', page.title || '', 'og');
    });

    // Product images
    $('[class*="product"] img, [class*="Product"] img, [data-product] img').each((_, el) => {
      addImage($(el).attr('src') || '', $(el).attr('alt') || '', 'product');
    });

    // Hero/banner images
    $('[class*="hero"] img, [class*="Hero"] img, [class*="banner"] img, [class*="Banner"] img').each((_, el) => {
      addImage($(el).attr('src') || '', $(el).attr('alt') || '', 'hero');
    });

    // General images
    $('img').each((_, el) => {
      const src = $(el).attr('src') || '';
      const width = parseInt($(el).attr('width') || '0', 10);
      const height = parseInt($(el).attr('height') || '0', 10);
      // Skip tracking pixels (tiny images)
      if ((width > 0 && width < 10) || (height > 0 && height < 10)) return;
      addImage(src, $(el).attr('alt') || '', 'content');
    });

    // ── Products from JSON-LD ──
    $('script[type="application/ld+json"]').each((_, el) => {
      try {
        const data = JSON.parse($(el).html() || '');
        const items = data['@type'] === 'ItemList'
          ? (data.itemListElement || []).map((e: Record<string, unknown>) => e.item || e)
          : data['@type'] === 'Product'
            ? [data]
            : [];

        for (const item of items) {
          if (!item?.name) continue;
          const product: ScrapedProduct = { name: item.name };
          if (item.description) product.description = String(item.description).slice(0, 200);
          if (item.offers) {
            const offer = Array.isArray(item.offers) ? item.offers[0] : item.offers;
            if (offer?.price) {
              product.price = `${offer.priceCurrency || ''}${offer.price}`;
            }
          }
          if (item.image) {
            const imgUrl = Array.isArray(item.image) ? item.image[0] : item.image;
            if (typeof imgUrl === 'string') {
              try {
                product.imageUrl = new URL(imgUrl, url).href;
              } catch { /* skip */ }
            }
          }
          if (item.url) product.link = item.url;
          page.products.push(product);

          // Also add product images to the images list
          if (product.imageUrl) {
            addImage(product.imageUrl, product.name, 'product');
          }
        }
      } catch {
        // Invalid JSON-LD, skip
      }
    });

    // ── Headings ──
    $('h1, h2').each((_, el) => {
      if (page.headings.length >= 10) return;
      const text = $(el).text().trim();
      if (text) page.headings.push(text);
    });

  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      page.error = 'Timeout (5s)';
    } else {
      page.error = err instanceof Error ? err.message : 'Fetch failed';
    }
  }

  return page;
}

// ─── Concurrent Scraper ──────────────────────────────────────────

export async function scrapeUrls(urls: string[]): Promise<ScrapedPage[]> {
  return Promise.all(urls.map(scrapePage));
}

// ─── Context Formatter ──────────────────────────────────────────

export function formatScrapedContext(pages: ScrapedPage[]): string {
  const successful = pages.filter((p) => !p.error);
  if (successful.length === 0) return '';

  const sections: string[] = [
    '--- SCRAPED WEBSITE CONTENT ---',
    'Use this real content and actual image URLs instead of generic/stock images.',
    '',
  ];

  for (const page of successful) {
    sections.push(`### ${page.url}`);

    if (page.siteName) sections.push(`Site: ${page.siteName}`);
    if (page.title) sections.push(`Title: ${page.title}`);
    if (page.description) sections.push(`Description: ${page.description}`);

    if (page.headings.length > 0) {
      sections.push(`Key headings: ${page.headings.join(' | ')}`);
    }

    if (page.products.length > 0) {
      sections.push('Products found on page:');
      for (const p of page.products) {
        let line = `- "${p.name}"`;
        if (p.price) line += ` (${p.price})`;
        if (p.description) line += ` - ${p.description}`;
        sections.push(line);
        if (p.imageUrl) sections.push(`  Image: ${p.imageUrl}`);
      }
    }

    if (page.images.length > 0) {
      sections.push('Available images from this site (USE THESE as mediaUrl values):');
      for (const img of page.images) {
        const altText = img.alt ? ` (${img.alt})` : '';
        sections.push(`- ${img.url}${altText} [${img.source}]`);
      }
    }

    sections.push('');
  }

  sections.push('--- END SCRAPED CONTENT ---');
  return sections.join('\n');
}
