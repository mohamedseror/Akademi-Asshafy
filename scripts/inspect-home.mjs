import fs from 'node:fs';
import * as cheerio from 'cheerio';
const $ = cheerio.load(fs.readFileSync('source.html', 'utf8'));
const text = $('.elementor-widget-wrap').text().replace(/\s+/g, ' ').trim();
console.log(text.slice(0, 14000));
