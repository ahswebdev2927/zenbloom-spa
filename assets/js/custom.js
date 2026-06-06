/* =========================================
   ZEN BLOOM HAIR & BEAUTY SPA CUSTOM JS
========================================= */

document.addEventListener('DOMContentLoaded', function() {
    // Pricing Table Search Functionality
    const searchInput = document.getElementById('pricingSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            let filter = searchInput.value.toLowerCase();
            let tableBody = document.getElementById('pricingTableBody');
            let trs = tableBody.getElementsByTagName('tr');

            for (let i = 0; i < trs.length; i++) {
                let tdName = trs[i].getElementsByTagName('td')[0];
                let tdCategory = trs[i].getElementsByTagName('td')[1];
                if (tdName || tdCategory) {
                    let textValueName = tdName.textContent || tdName.innerText;
                    let textValueCategory = tdCategory.textContent || tdCategory.innerText;
                    if (textValueName.toLowerCase().indexOf(filter) > -1 || textValueCategory.toLowerCase().indexOf(filter) > -1) {
                        trs[i].style.display = "";
                    } else {
                        trs[i].style.display = "none";
                    }
                }       
            }
        });
    }
});
