import fs from 'node:fs';
import * as cheerio from 'cheerio';
const $ = cheerio.load(fs.readFileSync('source.html', 'utf8'));
$('.elementor-counter').each((i, el) => {
  console.log(i, $(el).text().replace(/\s+/g, ' ').trim());
});
