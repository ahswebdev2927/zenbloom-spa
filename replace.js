const fs = require('fs');
const indexHtml = fs.readFileSync('index.html', 'utf8');
const serviceHtml = fs.readFileSync('service.html', 'utf8');

const getSection = (html, startStr, endStr) => {
    // Regex to find start and end regardless of \r\n or \n
    const startIdx = html.indexOf(startStr);
    const endIdx = html.indexOf(endStr);
    if(startIdx > -1 && endIdx > -1) {
        return html.substring(startIdx, endIdx);
    }
    return null;
}

// Extract from index
const startStrIndex = '<!--==============================\r\n    Services Section';
let servicesSection = getSection(indexHtml, startStrIndex, '<!--==============================\r\n    Gallery Area');
if (!servicesSection) {
    servicesSection = getSection(indexHtml, '<!--==============================\n    Services Section', '<!--==============================\n    Gallery Area');
}

// Tweak the button at the bottom of the copied section to be the WhatsApp CTA from before
servicesSection = servicesSection.replace(
    '<a href=\"service.html\" class=\"vs-btn\">View All Services & Pricing</a>',
    '<a href=\"https://wa.me/919914314318?text=Hi,%20I\'d%20like%20to%20know%20more%20about%20your%20salon%20and%20spa%20services.\" target=\"_blank\" class=\"whatsapp-cta-btn\"><i class=\"fab fa-whatsapp\"></i> Book on WhatsApp</a>'
);

// Find the boundaries in service.html
let startReplace = serviceHtml.indexOf('<!--==============================\r\n    Our Services Grid');
let endReplace = serviceHtml.indexOf('<!--==============================\r\n    Price Plan Area');

if (startReplace === -1) startReplace = serviceHtml.indexOf('<!--==============================\n    Our Services Grid');
if (endReplace === -1) endReplace = serviceHtml.indexOf('<!--==============================\n    Price Plan Area');

if(startReplace > -1 && endReplace > -1) {
    const newServiceHtml = serviceHtml.substring(0, startReplace) + servicesSection + serviceHtml.substring(endReplace);
    fs.writeFileSync('service.html', newServiceHtml, 'utf8');
    console.log('Replaced successfully');
} else {
    console.log('Could not find markers in service.html', startReplace, endReplace);
}
