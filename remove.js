const fs = require('fs');
let html = fs.readFileSync('service.html', 'utf8');
const regex = /<div class="mt-4 text-center">\s*<a href="service\.html" class="vs-btn style9">\s*View\s*Pricing\s*<\/a>\s*<\/div>/g;
const newHtml = html.replace(regex, '');
fs.writeFileSync('service.html', newHtml, 'utf8');
console.log('Removed View Pricing buttons');
