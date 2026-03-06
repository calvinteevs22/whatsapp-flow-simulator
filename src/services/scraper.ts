interface ScrapedData {
  title: string;
  description: string;
  industry?: string;
  products?: string[];
  imageUrls?: string[];
}

export async function scrapeWebsite(url: string): Promise<ScrapedData> {
  try {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
    const response = await fetch(proxyUrl);
    const data = await response.json();
    const html = data.contents || '';

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    const title = doc.querySelector('title')?.textContent?.trim() ||
      doc.querySelector('meta[property="og:title"]')?.getAttribute('content') || 'Business';

    const description = doc.querySelector('meta[name="description"]')?.getAttribute('content') ||
      doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';

    const imageUrls: string[] = [];
    const ogImage = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
    if (ogImage) imageUrls.push(ogImage);

    return { title, description, imageUrls };
  } catch {
    return { title: 'Business', description: '' };
  }
}

export function buildPromptFromScrape(data: ScrapedData, userPrompt: string): string {
  let context = userPrompt;
  if (data.title) context += `\n\nBusiness name: ${data.title}`;
  if (data.description) context += `\nDescription: ${data.description}`;
  return context;
}
