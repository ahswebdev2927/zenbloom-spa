const pricingData = [
  { cat: "Men", subcat: "Hair Cut", items: [ ["Hair Cut", "₹300"], ["Kids Cut (Below 10 Years)", "₹200"], ["Shaving / Beard Trim", "₹100"], ["Beard Design", "₹150"] ] },
  { cat: "Men", subcat: "Hair Coloring", items: [ ["Normal Color (Base)", "₹700"], ["Professional Color", "₹1000"], ["Beard Color", "₹500"] ] },
  { cat: "Men", subcat: "Hair Wash", items: [ ["Hair Wash", "₹150"], ["Deep Conditioner", "₹300"] ] },
  { cat: "Men", subcat: "Head Massage", items: [ ["Head Massage (With Steam)", "₹200"] ] },
  { cat: "Men", subcat: "Hair Treatments", items: [ ["Hair Spa (Dry & Damage)", "₹1000"], ["Botox Spa", "₹1500"], ["Dandruff Treatment", "₹1200"], ["Anti Hairfall Treatment", "₹1800"] ] },
  { cat: "Men", subcat: "Hair Straightening", items: [ ["Permanent Straightening (Up to Neck)", "₹3500+"] ] },
  { cat: "Men", subcat: "Waxing", items: [ ["Full Hands", "₹500"], ["Under Arms", "₹150"], ["Chest", "₹400"], ["Full Legs", "₹800"], ["Half Legs", "₹400"], ["Black Area", "₹400"] ] },
  { cat: "Men", subcat: "D-Tan", items: [ ["Face & Neck (Basic)", "₹500"], ["Face & Neck (Premium)", "₹1000"] ] },
  
  { cat: "Women", subcat: "Hair Cut & Styling", items: [ ["Haircut + Wash + Setting", "₹950"], ["Creative Cut", "₹1200"], ["Advance Blow Dry", "₹500"], ["Happy Child (Below 12 Years)", "₹400"], ["Hairstyling", "₹2000+"] ] },
  { cat: "Women", subcat: "Hair Coloring", items: [ ["Up to Shoulder", "₹2000"], ["Below Shoulder", "₹3000"], ["Up to Waist", "₹4500"], ["Root Touch-Up", "₹1200"] ] },
  { cat: "Women", subcat: "Hair Wash", items: [ ["Hair Wash", "₹300"], ["Deep Conditioner", "₹600"] ] },
  { cat: "Women", subcat: "Head Massage", items: [ ["Head Massage (With Steam)", "₹400"] ] },
  { cat: "Women", subcat: "Highlights / Streaking", items: [ ["Up to Shoulder", "₹2000"], ["Below Shoulder", "₹2500"], ["Up to Waist", "₹2500"], ["Profile Area (4 Streaks)", "₹2000"] ] },
  { cat: "Women", subcat: "Hair Treatments", items: [ ["Hair Spa (Dry & Damage)", "₹1000"], ["Hair Spa (Below Shoulder)", "₹2000"], ["Botox Spa", "₹3000"], ["Dandruff Treatment", "₹1800"], ["Anti Hairfall Treatment", "₹2000"] ] },
  { cat: "Women", subcat: "Keratin Treatment", items: [ ["Up to Shoulder", "₹5000"], ["Below Shoulder", "₹6000"], ["Up to Waist", "₹7000"] ] },
  
  { cat: "Facials", subcat: "Basic Facials", items: [ ["Herbal Facial", "₹700"], ["Aroma Facial", "₹800"], ["Fruit Facial", "₹900"], ["O3+ De-Tan Facial", "₹800"], ["Aloe Vera Facial", "₹1000"], ["Pearl Facial", "₹1200"] ] },
  { cat: "Facials", subcat: "Premium Facials", items: [ ["Anti-Tan Facial", "₹1500"], ["Insta Glow Facial", "₹1500"], ["Skin Tightening Facial", "₹1700"], ["Gold Facial", "₹1500+"], ["Silver Facial", "₹1500+"], ["Diamond Facial", "₹1500+"], ["Organic Facial", "₹1500+"], ["Platinum Facial", "₹2000+"], ["Whitening Facial", "₹2000+"] ] },
  { cat: "Facials", subcat: "Advanced Facials", items: [ ["Pigmentation Facial", "₹2500+"], ["Rejuvenating Facial", "₹2500+"], ["Anti Acne Facial", "₹3000+"], ["Anti Aging Facial", "₹3000+"], ["Bride & Groom Facial", "₹3500+"] ] },
  
  { cat: "Beauty & Waxing", subcat: "Beauty Essentials", items: [ ["Threading", "₹50"], ["Eyebrows", "₹50"], ["Upper Lip", "₹50"], ["Chin", "₹40"], ["Forehead", "₹40"], ["Full Face", "₹250"] ] },
  { cat: "Beauty & Waxing", subcat: "Rica Wax", items: [ ["Full Arms", "₹800"], ["Half Arms", "₹400"], ["Under Arms", "₹300"], ["Half Legs", "₹800"], ["Full Legs", "₹1300"], ["Full Body", "₹5000"] ] },
  { cat: "Beauty & Waxing", subcat: "Fruit Wax", items: [ ["Chin", "₹50"], ["Upper Lip", "₹50"], ["Full Face", "₹250"], ["Foot Wax", "₹250"], ["Half Arms", "₹300"], ["Full Arms", "₹500"], ["Under Arms", "₹200"], ["Half Legs", "₹500"], ["Full Legs", "₹1000"], ["Full Body", "₹3500"] ] },
  { cat: "Beauty & Waxing", subcat: "Brazilian Wax", items: [ ["Under Arms", "₹500"], ["Full Face", "₹800"], ["Chin", "₹80"], ["Upper Lips", "₹80"] ] },
  { cat: "Beauty & Waxing", subcat: "Manicure", items: [ ["Manicure", "₹700"], ["Christian Manicure", "₹1200"], ["Spa Manicure", "₹1000"] ] },
  { cat: "Beauty & Waxing", subcat: "Pedicure", items: [ ["Pedicure", "₹700"], ["Spa Pedicure", "₹1000"], ["Foot Treatment", "₹1500"], ["Foot Relaxation Massage", "₹500"] ] },
  { cat: "Beauty & Waxing", subcat: "Tan Packs", items: [ ["Full Arms Tan Pack", "₹800"], ["Full Legs Tan Pack", "₹1200"], ["Half Legs Tan Pack", "₹600"], ["Foot Pack", "₹500"], ["Face Tan Pack", "₹600"] ] },
  
  { cat: "Body & Spa", subcat: "Soul Healing", items: [ ["Swedish Massage (60 Min)", "₹2600"], ["Swedish Massage (90 Min)", "₹3600"], ["Swedish Massage (120 Min)", "₹4600"], ["Aromatherapy Massage (60 Min)", "₹2800"], ["Aromatherapy Massage (90 Min)", "₹3800"], ["Aromatherapy Massage (120 Min)", "₹4800"], ["Herbal Potli Massage (60 Min)", "₹3100"], ["Herbal Potli Massage (90 Min)", "₹4800"], ["Herbal Potli Massage (120 Min)", "₹5800"], ["Hot Stone Massage (60 Min)", "₹3100"], ["Hot Stone Massage (90 Min)", "₹4800"], ["Hot Stone Massage (120 Min)", "₹5800"] ] },
  { cat: "Body & Spa", subcat: "Therapeutic Massage", items: [ ["Deep Tissue Massage (60 Min)", "₹3100"], ["Deep Tissue Massage (90 Min)", "₹4800"], ["Deep Tissue Massage (120 Min)", "₹6000"], ["Trigger Point Therapy (60 Min)", "₹3100"], ["Trigger Point Therapy (90 Min)", "₹4800"], ["Trigger Point Therapy (120 Min)", "₹5800"], ["Sports Massage (60 Min)", "₹3100"], ["Sports Massage (90 Min)", "₹4800"], ["Sports Massage (120 Min)", "₹5800"] ] },
  { cat: "Body & Spa", subcat: "Holistic Massage", items: [ ["Signature Massage (60 Min)", "₹3100"], ["Signature Massage (90 Min)", "₹4100"], ["Signature Massage (120 Min)", "₹5400"], ["Thai Massage (60 Min)", "₹2700"], ["Thai Massage (90 Min)", "₹3800"], ["Thai Massage (120 Min)", "₹4500"], ["Shiatsu Massage (60 Min)", "₹2800"], ["Shiatsu Massage (90 Min)", "₹3800"], ["Shiatsu Massage (120 Min)", "₹4800"], ["Tsuboki Japanese Foot Massage (60 Min)", "₹2700"], ["Tsuboki Japanese Foot Massage (90 Min)", "₹3700"], ["Tsuboki Japanese Foot Massage (120 Min)", "₹4800"], ["Balinese Massage (60 Min)", "₹2800"], ["Balinese Massage (90 Min)", "₹3800"], ["Balinese Massage (120 Min)", "₹4800"] ] },
  { cat: "Body & Spa", subcat: "Zen Bloom Special", items: [ ["Jacuzzi Massage (60 Min)", "₹9000"], ["Jacuzzi Massage (90 Min)", "₹10000"], ["Jacuzzi Massage (120 Min)", "₹12000"] ] },
  { cat: "Body & Spa", subcat: "Express Massage", items: [ ["Back & Shoulder (30 Min)", "₹1200"], ["Back & Shoulder (45 Min)", "₹1700"], ["Back & Shoulder (60 Min)", "₹2199"], ["Foot & Hand (30 Min)", "₹1300"], ["Foot & Hand (45 Min)", "₹1800"], ["Foot & Hand (60 Min)", "₹2299"], ["Foot Massage (30 Min)", "₹1400"], ["Foot Massage (45 Min)", "₹1900"], ["Foot Massage (60 Min)", "₹2499"], ["Head Massage (30 Min)", "₹1200"], ["Head Massage (45 Min)", "₹1700"], ["Head Massage (60 Min)", "₹2199"], ["Cupping Massage (30 Min)", "₹1200"], ["Cupping Massage (45 Min)", "₹1800"] ] },
  
  { cat: "Makeup", subcat: "Makeup", items: [ ["Party Makeup", "₹3000"], ["Bridal Makeup", "₹15000"], ["Reception Makeup", "₹15000"], ["Groom Makeup", "₹8000"], ["Hair Updo", "₹3000"] ] },
  
  { cat: "Packages", subcat: "Bridal Packages", isCard: true, items: [ 
      { name: "Pre Bridal Package", price: "₹10,000", desc: "Wax, Threading, Body Polishing, Spa Mani-Pedi, Hair Spa, Hair Cut, Bridal Facial" }, 
      { name: "Simple Makeup Package", price: "₹5,000", desc: "Makeup + Hairstyle + Saree Draping" }, 
      { name: "Bridal Package (Mat Look)", price: "₹10,000", desc: "Saree Draping + Makeup + Hairstyle" }, 
      { name: "Glossy Makeup Package", price: "₹12,000", desc: "Saree Draping + Makeup + Hairstyle" } 
  ]},
  { cat: "Packages", subcat: "Groom Packages", isCard: true, items: [ 
      { name: "Groom Package", price: "₹8,000", desc: "Hair Cut, Trim, Manicure, Pedicure, Face Tan Pack, Hair Spa / Hair Colour, Special Groom Facial" }, 
      { name: "Advance Groom Package", price: "₹10,000", desc: "Hair Cut, Trim, Manicure, Pedicure, Face Tan Pack, Hair Spa / Colour, Body Polishing, Special Facial" } 
  ]},
  { cat: "Packages", subcat: "Combo Packages - Men", isCard: true, items: [ 
      { name: "Combo 1", price: "₹499", desc: "Hair Cut + Beard + Head Massage" }, 
      { name: "Combo 2", price: "₹699", desc: "Hair Cut + Beard + D-Tan" }, 
      { name: "Combo 3", price: "₹1199", desc: "Hair Cut + Beard + Hair Colour" }, 
      { name: "Combo 4", price: "₹1499", desc: "Hair Cut + Beard + Facial" }, 
      { name: "Combo 5", price: "₹1999", desc: "D-Tan + Premium Facial" } 
  ]},
  { cat: "Packages", subcat: "Combo Packages - Women", isCard: true, items: [ 
      { name: "Combo 1", price: "₹999", desc: "Hair Cut + Hair Spa" }, 
      { name: "Combo 2", price: "₹1199", desc: "Hair Cut + Root Touch-Up" }, 
      { name: "Combo 3", price: "₹1499", desc: "D-Tan + Facial" }, 
      { name: "Combo 4", price: "₹1999", desc: "Full Arms + Under Arms + D-Tan + Premium Facial" }, 
      { name: "Combo 5", price: "₹2499", desc: "Half Legs + Full Arms + Hair Spa" } 
  ]},
  
  { cat: "Memberships", subcat: "Membership Plans", isCard: true, featured: true, items: [ 
      { name: "Basic Membership", price: "₹10,000", desc: "5+1 De-Stress Therapies" }, 
      { name: "Standard Membership", price: "₹22,000", desc: "5+1 De-Stress + 4+1 Deep Tissue + 1 Skin Therapy" }, 
      { name: "Premium Membership", price: "₹27,000", desc: "5+1 De-Stress + 4+1 Deep Tissue + Body Polishing + Skin Therapy + Spa Pedicure/Foot Spa" } 
  ]}
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('modern-pricing-container');
    if(!container) return;

    // Helper to make ID safe
    const makeId = (str) => str.replace(/\s+/g, '-').replace(/&/g, 'and').replace(/[^a-zA-Z0-9\-]/g, '');

    // Build Main Tabs
    const categories = [...new Set(pricingData.map(d => d.cat))];
    let tabsHtml = '<div class="pricing-tabs-wrapper"><ul class="pricing-tabs">';
    categories.forEach((cat, index) => {
        tabsHtml += `<li class="pricing-tab ${index === 0 ? 'active' : ''}" data-target="${makeId(cat)}">${cat}</li>`;
    });
    tabsHtml += '</ul></div>';

    // Build Content Panels
    let contentHtml = '<div class="pricing-content-wrapper">';
    categories.forEach((cat, catIndex) => {
        const catData = pricingData.filter(d => d.cat === cat);
        contentHtml += `<div class="pricing-panel ${catIndex === 0 ? 'active' : ''}" id="${makeId(cat)}">`;
        
        // Build Sub-Tabs if there's more than 1 subcat
        if(catData.length > 1) {
            contentHtml += '<div class="pricing-sub-tabs-wrapper"><ul class="pricing-sub-tabs">';
            catData.forEach((sub, subIndex) => {
                const subTarget = makeId(cat + '-' + sub.subcat);
                contentHtml += `<li class="pricing-sub-tab ${subIndex === 0 ? 'active' : ''}" data-subtarget="${subTarget}">${sub.subcat}</li>`;
            });
            contentHtml += '</ul></div>';
        }

        // Build Sub-Panels
        catData.forEach((sub, subIndex) => {
            const subTarget = makeId(cat + '-' + sub.subcat);
            // Hide all subpanels initially except the first one (if multiple)
            const isActive = subIndex === 0 || catData.length === 1 ? 'active' : '';
            contentHtml += `<div class="pricing-sub-panel ${isActive}" id="${subTarget}">`;
            
            // Subcat Title (only show if 1 subcat, else the active tab represents the title)
            if(catData.length === 1) {
                contentHtml += `<h3 class="pricing-subcat-title">${sub.subcat}</h3>`;
            }
            
            if (sub.isCard) {
                // Card Layout for Packages/Memberships
                contentHtml += '<div class="row pricing-cards-row">';
                sub.items.forEach(item => {
                    const msg = encodeURIComponent("Hi, I'd like to book " + item.name + " (" + sub.subcat + ").");
                    contentHtml += `
                        <div class="col-md-6 col-lg-4 mb-30">
                            <div class="pricing-card ${sub.featured ? 'featured' : ''}">
                                ${sub.featured ? '<div class="pricing-badge">Best Value</div>' : ''}
                                <h4 class="pricing-card-title">${item.name}</h4>
                                <div class="pricing-card-price">${item.price}</div>
                                <p class="pricing-card-desc">${item.desc}</p>
                                <a href="https://wa.me/919914314318?text=${msg}" target="_blank" class="vs-btn style9 w-100">Book Package</a>
                            </div>
                        </div>
                    `;
                });
                contentHtml += '</div>';
            } else {
                // Menu Layout for Regular Services
                contentHtml += '<div class="pricing-menu-list">';
                sub.items.forEach(item => {
                    const msg = encodeURIComponent("Hi, I'd like to book " + item[0] + " (" + sub.subcat + ").");
                    contentHtml += `
                        <div class="pricing-menu-item">
                            <div class="pricing-menu-name">${item[0]}</div>
                            <div class="pricing-menu-dots"></div>
                            <div class="pricing-menu-price">${item[1]}</div>
                            <a href="https://wa.me/919914314318?text=${msg}" target="_blank" class="pricing-menu-book"><i class="fab fa-whatsapp"></i></a>
                        </div>
                    `;
                });
                contentHtml += '</div>';
            }
            contentHtml += '</div>'; // close sub-panel
        });
        
        contentHtml += '</div>'; // close main panel
    });
    contentHtml += '</div>';

    container.innerHTML = tabsHtml + contentHtml;

    // Main Tab Switching Logic
    const tabs = document.querySelectorAll('.pricing-tab');
    const panels = document.querySelectorAll('.pricing-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(tab.getAttribute('data-target')).classList.add('active');
        });
    });

    // Sub-Tab Switching Logic
    const subTabs = document.querySelectorAll('.pricing-sub-tab');
    
    subTabs.forEach(subTab => {
        subTab.addEventListener('click', (e) => {
            const parentPanel = e.target.closest('.pricing-panel');
            const siblingTabs = parentPanel.querySelectorAll('.pricing-sub-tab');
            const siblingPanels = parentPanel.querySelectorAll('.pricing-sub-panel');
            
            siblingTabs.forEach(t => t.classList.remove('active'));
            siblingPanels.forEach(p => p.classList.remove('active'));
            
            subTab.classList.add('active');
            document.getElementById(subTab.getAttribute('data-subtarget')).classList.add('active');
        });
    });

    // Search Logic Integration
    const searchInput = document.getElementById('pricingSearch');
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            // If empty, reset everything
            if(!query) {
                document.querySelector('.pricing-tabs-wrapper').style.display = 'block';
                panels.forEach(p => {
                    p.style.display = '';
                    p.querySelectorAll('.pricing-sub-tabs-wrapper').forEach(tw => tw.style.display = '');
                    p.querySelectorAll('.pricing-sub-panel').forEach((sp, i) => {
                         sp.style.display = '';
                         // keep only the active ones visible
                         if(!sp.classList.contains('active') && p.querySelectorAll('.pricing-sub-tabs-wrapper').length > 0) {
                             sp.classList.remove('active');
                         }
                    });
                    p.querySelectorAll('.pricing-cards-row, .pricing-menu-list, .col-md-6, .pricing-menu-item').forEach(el => el.style.display = '');
                });
                // Ensure active panels are correct based on tabs
                document.querySelectorAll('.pricing-sub-tabs').forEach(ul => {
                     const activeTab = ul.querySelector('.active');
                     if(activeTab) {
                        const activeTabTarget = activeTab.getAttribute('data-subtarget');
                        document.getElementById(activeTabTarget).classList.add('active');
                     }
                });
                return;
            }

            // Hide main tabs and sub tabs during search
            document.querySelector('.pricing-tabs-wrapper').style.display = 'none';
            document.querySelectorAll('.pricing-sub-tabs-wrapper').forEach(w => w.style.display = 'none');

            panels.forEach(panel => {
                let panelHasMatch = false;
                panel.style.display = 'block'; // force show to search inside
                
                const subPanels = panel.querySelectorAll('.pricing-sub-panel');
                subPanels.forEach(subPanel => {
                    let subPanelHasMatch = false;
                    subPanel.classList.add('active'); // forcefully show all subpanels during search

                    // Search Cards
                    const cards = subPanel.querySelectorAll('.col-md-6');
                    cards.forEach(card => {
                        const text = card.textContent.toLowerCase();
                        if(text.includes(query)) {
                            card.style.display = '';
                            subPanelHasMatch = true;
                            card.closest('.pricing-cards-row').style.display = '';
                        } else {
                            card.style.display = 'none';
                        }
                    });

                    // Search Menu Items
                    const items = subPanel.querySelectorAll('.pricing-menu-item');
                    items.forEach(item => {
                        const text = item.textContent.toLowerCase();
                        if(text.includes(query)) {
                            item.style.display = '';
                            subPanelHasMatch = true;
                            item.closest('.pricing-menu-list').style.display = '';
                        } else {
                            item.style.display = 'none';
                        }
                    });

                    if(!subPanelHasMatch) {
                        subPanel.classList.remove('active');
                        subPanel.style.display = 'none'; // specifically hide if no match
                    } else {
                        subPanel.style.display = '';
                        panelHasMatch = true;
                    }
                });

                if(!panelHasMatch) panel.style.display = 'none';
            });
        });
    }
});
