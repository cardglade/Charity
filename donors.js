// Donor data
var donors = [
  { name: 'John D.', amount: '500 USDT', cause: 'Tsunami Relief Fund', location: 'New York, USA', date: 'August 14, 2025' },
  { name: 'Anonymous', amount: '0.001 BTC', cause: 'Education & Empowerment', location: 'London, UK', date: 'August 13, 2025' },
  { name: 'Jane S.', amount: '100 USDT', cause: 'Homelessness Support', location: 'Sydney, Australia', date: 'August 12, 2025' },
  { name: 'M. Chen', amount: '0.005 BTC', cause: 'Animal Welfare Initiatives', location: 'Toronto, Canada', date: 'August 11, 2025' },
  { name: 'Anonymous', amount: '25 USDT', cause: 'Tsunami Relief Fund', location: 'Lagos, Nigeria', date: 'August 10, 2025' },
  { name: 'Linda K.', amount: '26.80 ETH', cause: 'General Fund', location: 'Paris, France', date: 'August 9, 2025' },
  { name: 'Tim G.', amount: '69.20 USDT', cause: 'Environmental Protection', location: 'Berlin, Germany', date: 'August 8, 2025' },
  { name: 'Naomi L.', amount: '26.80 BTC', cause: 'Healthcare Access', location: 'Tokyo, Japan', date: 'August 7, 2025' },
];

// Populate donor wall
function populateDonorWall() {
  var donorTableBody = document.getElementById('donor-table-body');
  if (!donorTableBody) return;

  donorTableBody.innerHTML = '';
  donors.forEach(function(donor) {
    var row = document.createElement('tr');
    row.innerHTML = `
      <td>${donor.name}</td>
      <td>${donor.amount}</td>
      <td>${donor.cause}</td>
      <td>${donor.location}</td>
      <td>${donor.date}</td>
    `;
    donorTableBody.appendChild(row);
  });
}

// Calculate totals
function calculateTotals() {
  var totals = {};
  donors.forEach(function(donor) {
    var parts = donor.amount.split(" ");
    var value = parseFloat(parts[0]);
    var currency = parts[1];
    if (!totals[currency]) totals[currency] = 0;
    totals[currency] += value;
  });
  return totals;
}

// Render totals
function renderTotals() {
  var totals = calculateTotals();
  var totalsContainer = document.getElementById('totals-summary');
  if (!totalsContainer) return;

  totalsContainer.innerHTML = '';
  for (var currency in totals) {
    var total = totals[currency];
    var card = document.createElement('div');
    card.className = "total-card";
    card.innerHTML = `
      <h4>${currency} Total</h4>
      <p>${total.toLocaleString()} ${currency}</p>
      <span>Combined donations in ${currency}</span>
    `;
    totalsContainer.appendChild(card);
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  populateDonorWall();
  renderTotals();
});
