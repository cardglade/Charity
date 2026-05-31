// Populate Spending Transparency + Totals
function populateFundsUsage() {
  var usage = [
    { expense: 'Emergency Medical Supplies', amount: '300 USDT', cause: 'Tsunami Relief Fund', location: 'Jakarta, Indonesia', date: 'August 14, 2025' },
    { expense: 'School Materials for Children', amount: '0.002 BTC', cause: 'Education & Empowerment', location: 'Lagos, Nigeria', date: 'August 13, 2025' },
    { expense: 'Temporary Shelter Support', amount: '200 USDT', cause: 'Homelessness Support', location: 'Sydney, Australia', date: 'August 12, 2025' },
    { expense: 'Animal Rescue Food & Care', amount: '0.001 BTC', cause: 'Animal Welfare Initiatives', location: 'Toronto, Canada', date: 'August 11, 2025' },
    { expense: 'Mobile Clinics Setup', amount: '500 USDT', cause: 'Healthcare Access', location: 'Tokyo, Japan', date: 'August 10, 2025' },
    { expense: 'Tree Planting Initiative', amount: '120 USDT', cause: 'Environmental Protection', location: 'Berlin, Germany', date: 'August 9, 2025' },
    { expense: 'Rebuilding 250 Homes After Tsunami', amount: '15 BTC', cause: 'Tsunami Relief Fund', location: 'Banda Aceh, Indonesia', date: 'August 5, 2025' },
    { expense: 'National Vaccination Drive', amount: '2,500,000 USDT', cause: 'Healthcare Access', location: 'Delhi, India', date: 'August 1, 2025' },
    { expense: 'Global Education Endowment', amount: '1,200 ETH', cause: 'Education & Empowerment', location: 'Nairobi, Kenya', date: 'July 28, 2025' },
    { expense: 'Wildlife Conservation Program', amount: '8 BTC', cause: 'Animal Welfare Initiatives', location: 'Cape Town, South Africa', date: 'July 20, 2025' },
    { expense: 'Climate Action Mega Project', amount: '5,000,000 USDT', cause: 'Environmental Protection', location: 'Amazon Rainforest, Brazil', date: 'July 15, 2025' },
    { expense: 'Surgery for Child with Heart Condition (Adewale, 6yrs)', amount: '45,000 USDT', cause: 'Healthcare Access', location: 'Lagos, Nigeria', date: 'July 10, 2025' },
    { expense: 'University Scholarships for 150 Students', amount: '600,000 USDT', cause: 'Education & Empowerment', location: 'Accra, Ghana', date: 'July 5, 2025' },
    { expense: 'Safe Water Wells Installation (12 Communities)', amount: '80 ETH', cause: 'General Fund', location: 'Maiduguri, Nigeria', date: 'June 30, 2025' },
    { expense: 'Cancer Treatment Support for Blessing O.', amount: '32,000 USDT', cause: 'Healthcare Access', location: 'Enugu, Nigeria', date: 'June 25, 2025' },
    { expense: 'Feeding Program (10,000 Meals for Homeless)', amount: '250,000 USDT', cause: 'Homelessness Support', location: 'Los Angeles, USA', date: 'June 20, 2025' },
    { expense: 'Vocational Training for Widows & Single Mothers', amount: '100,000 USDT', cause: 'Education & Empowerment', location: 'Kampala, Uganda', date: 'June 15, 2025' },
    { expense: 'Emergency Relief for Gaza Families', amount: '1,000,000 USDT', cause: 'Humanitarian Crisis', location: 'Gaza, Palestine', date: 'June 10, 2025' },
    { expense: 'Orphanage Renovation & Child Care Facilities', amount: '75 ETH', cause: 'General Fund', location: 'Kigali, Rwanda', date: 'June 5, 2025' }
  ];

  var fundsUsageBody   = document.getElementById('funds-usage-body');
  var summaryContainer = document.getElementById('funds-usage-summary');
  var totalsFoot       = document.getElementById('funds-usage-totals');

  if (!fundsUsageBody) return;

  // 1) Render table body
  fundsUsageBody.innerHTML = '';
  usage.forEach(function(item) {
    var row = document.createElement('tr');
    row.innerHTML = 
      '<td class="px-6 py-4 whitespace-nowrap">' + item.date + '</td>' +
        '<td class="px-6 py-4 whitespace-nowrap">' + item.amount + '</td>' +
        '<td class="px-6 py-4 whitespace-nowrap">' + item.location + '</td>' +
        '<td class="px-6 py-4 whitespace-nowrap">' + item.expense + '</td>' +
        '<td class="px-6 py-4 whitespace-nowrap">' + item.cause + '</td>';
    fundsUsageBody.appendChild(row);
  });

  // 2) Compute totals by currency
  var totals = calculateCurrencyTotals(usage);

  // 3) Render summary cards
  if (summaryContainer) {
    summaryContainer.innerHTML = '';
    var cards = buildSummaryCards(totals);
    cards.forEach(function(card) { summaryContainer.appendChild(card); });
  }

  // 4) Render totals in table footer
  if (totalsFoot) {
    totalsFoot.innerHTML = buildTotalsFooterHTML(totals);
  }
}

/* ---------- Helpers ---------- */

// Parse "2,500,000 USDT" or "0.002 BTC" to { value: Number, currency: 'USDT' }
function parseAmountCurrency(str) {
  if (!str) return null;
  var match = String(str).trim().match(/([\d.,]+)\s*([A-Za-z]+)/);
  if (!match) return null;
  var value = parseFloat(match[1].replace(/,/g, ''));
  var currency = match[2].toUpperCase();
  return { value: isNaN(value) ? 0 : value, currency: currency };
}

// Accumulate totals & counts by currency
function calculateCurrencyTotals(list) {
  var acc = {};
  list.forEach(function(item) {
    var parsed = parseAmountCurrency(item.amount);
    if (!parsed) return;
    var key = parsed.currency;
    if (!acc[key]) acc[key] = { total: 0, count: 0 };
    acc[key].total += parsed.value;
    acc[key].count += 1;
  });
  return acc;
}

// Format numbers with separators (for fiat-like tokens)
function formatWithSeparators(num) {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

// Format crypto with up to 6 decimals
function formatCrypto(num) {
  return Number(num).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 6 });
}

// Build summary card DOM nodes
function buildSummaryCards(totals) {
  var order = ['USDT', 'BTC', 'ETH'];
  var cards = [];
  order.forEach(function(symbol) {
    if (!totals[symbol]) return;
    var total = totals[symbol].total;
    var count = totals[symbol].count;
    var card = document.createElement('div');
    card.className = 'nf-funds-card ' + symbol.toLowerCase();

    var amountStr = (symbol === 'USDT') ? formatWithSeparators(total) + ' ' + symbol : formatCrypto(total) + ' ' + symbol;

    card.innerHTML = 
      '<span class="nf-tag">' + symbol + '</span>' +
      '<div class="nf-amount">' + amountStr + '</div>' +
      '<div class="nf-meta">' + count + ' ' + (count === 1 ? 'transaction' : 'transactions') + '</div>';
    cards.push(card);
  });
  return cards;
}

// Build footer HTML
function buildTotalsFooterHTML(totals) {
  var html = '';
  for (var currency in totals) {
    var t = totals[currency];
    html += '<tr><td colspan="2">' + currency + ' Total</td><td colspan="3">' + formatWithSeparators(t.total) + ' ' + currency + '</td></tr>';
  }
  return html;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
  populateFundsUsage();
});
