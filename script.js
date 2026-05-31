document.addEventListener('DOMContentLoaded', function() {
    // Universal Cookie Consent Logic
const cookieBanner = document.getElementById('cookie-banner');
const acceptCookiesBtn = document.getElementById('accept-cookies');

// Helper: get timestamp of last consent
function getLastConsentTime() {
    return parseInt(localStorage.getItem('cookieConsentTime')) || 0;
}

// Helper: check if 20 minutes passed
function hasConsentExpired() {
    const lastTime = getLastConsentTime();
    const now = Date.now();
    return (now - lastTime) > (20 * 60 * 1000); // 20 minutes in ms
}

// Show banner if no consent OR expired
if (!localStorage.getItem('cookieConsent') || hasConsentExpired()) {
    setTimeout(() => {
        if (cookieBanner) {
            cookieBanner.classList.add('show'); 
        }
    }, 1000);
}

if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'true');
        localStorage.setItem('cookieConsentTime', Date.now().toString());
        if (cookieBanner) {
            cookieBanner.classList.remove('show');
        }
    });
}
    

    // Universal Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu-overlay');

    if (hamburger) { // Ensure hamburger exists
        hamburger.addEventListener('click', () => {
            if (mobileMenu) { // Ensure mobile menu exists
                mobileMenu.classList.toggle('open'); // Use 'open' class from CSS
            }
            hamburger.classList.toggle('open'); // Use 'open' class from CSS
            document.body.classList.toggle('no-scroll'); // Assuming 'no-scroll' class in CSS for body overflow
        });

        // Close mobile menu when a link inside it is clicked
        if (mobileMenu) {
            mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('open');
                    hamburger.classList.remove('open');
                    document.body.classList.remove('no-scroll');
                });
            });
        }
    }

    // Scroll-based Fade-in Animation Logic
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear'); // Using 'appear' class as defined in CSS
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
    
    // Home Page - Newsletter Form Logic
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMessage = document.getElementById('newsletter-message');
    
    if (newsletterForm) { // Ensure newsletterForm exists
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Simulating a successful form submission
            console.log('Newsletter subscription submitted.');
            
            // Hide the form and show the success message
            newsletterForm.classList.add('hidden');
            if (newsletterMessage) { // Ensure newsletterMessage exists
                newsletterMessage.classList.remove('hidden');
            }
            
            // Reset after a few seconds and show the form again
            setTimeout(() => {
                if (newsletterMessage) { // Ensure newsletterMessage exists
                    newsletterMessage.classList.add('hidden');
                }
                newsletterForm.classList.remove('hidden');
                newsletterForm.reset();
            }, 3000);
            
            // API call would go here to handle the actual subscription
            // fetch('/api/subscribe', { method: 'POST', body: new FormData(this) });
        });
    }


    // Donations Page - Multi-step Form Logic (Only if on donations.html)
    const donationFormStep1 = document.getElementById('donation-form-step-1');
    const donationFormStep2 = document.getElementById('donation-form-step-2');
    const donationFormStep3 = document.getElementById('donation-form-step-3');
    const cryptoSelect = document.getElementById('crypto-select');
    const nextStep3Btn = document.getElementById('next-step-3');
    const backStep1Btn = document.getElementById('back-step-1');
    const backStep2Btn = document.getElementById('back-step-2');
    const proofUpload = document.getElementById('proof-upload');
    const proofPreviewImg = document.getElementById('proof-preview-img');
    const proofPreviewContainer = document.getElementById('proof-preview-container');
    const donationSuccessMessage = document.getElementById('donation-success-message');
    const donationFormTitle = document.getElementById('donation-form-title');
    const donorTypeDropdown = document.getElementById('donor-type');
    const donorDetailsSection = document.getElementById('donor-details-section');
    const locationDropdowns = document.getElementById('location-dropdowns');
    const walletAddressDisplay = document.getElementById('wallet-address-display');
    const qrCodeImg = document.getElementById('qr-code-img');
    const cryptoNameDisplay = document.getElementById('crypto-name-display');
    const networkDisplay = document.getElementById('network-display');
    const copyButton = document.querySelector('.copy-btn');


    /// ✅ Step tracker elements
const stepElements = document.querySelectorAll('.donation-steps .step');
const lineElements = document.querySelectorAll('.donation-steps .line');

// Utility function to navigate form steps + update tracker
function navigateToStep(step) {
    // Hide all forms first
    if (donationFormStep1) donationFormStep1.classList.add('hidden');
    if (donationFormStep2) donationFormStep2.classList.add('hidden');
    if (donationFormStep3) donationFormStep3.classList.add('hidden');

    // Reset tracker UI
    stepElements.forEach(s => s.classList.remove('active', 'completed'));
    lineElements.forEach(l => l.style.background = "#e5e7eb");

    // Step 1
    if (step === 1) {
        if (donationFormStep1) donationFormStep1.classList.remove('hidden');
        if (donationFormTitle) donationFormTitle.textContent = "Your Donation Details";
        stepElements[0]?.classList.add('active');
    }
    // Step 2
    else if (step === 2) {
        if (donationFormStep2) donationFormStep2.classList.remove('hidden');
        if (donationFormTitle) donationFormTitle.textContent = "Select Cryptocurrency";
        stepElements[0]?.classList.add('completed');
        stepElements[1]?.classList.add('active');
        lineElements[0] && (lineElements[0].style.background = "#ef4444");
    }
    // Step 3
    else if (step === 3) {
        if (donationFormStep3) donationFormStep3.classList.remove('hidden');
        if (donationFormTitle) donationFormTitle.textContent = "Complete Donation";
        stepElements[0]?.classList.add('completed');
        stepElements[1]?.classList.add('completed');
        stepElements[2]?.classList.add('active');
        lineElements[0] && (lineElements[0].style.background = "#ef4444");
        lineElements[1] && (lineElements[1].style.background = "#ef4444");
    }
}

    // Initialize donor details based on selected type
    function updateDonorDetailsInputs() {
        if (!donorTypeDropdown || !donorDetailsSection || !locationDropdowns) return;

        const selectedType = donorTypeDropdown.value;
        donorDetailsSection.innerHTML = ''; // Clear previous inputs

        // Hide/show location dropdowns
        if (selectedType === 'anonymous') {
            locationDropdowns.classList.add('hidden');
        } else {
            locationDropdowns.classList.remove('hidden');
        }

        if (selectedType === 'individual') {
            donorDetailsSection.innerHTML = `
                <div class="form-group">
                    <label for="donor-name" class="block text-lg font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" id="donor-name" name="donorName" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" required>
                </div>
                <div class="form-group">
                    <label for="donor-email" class="block text-lg font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" id="donor-email" name="donorEmail" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" required>
                </div>
            `;
        } else if (selectedType === 'organization') {
            donorDetailsSection.innerHTML = `
                <div class="form-group">
                    <label for="org-name" class="block text-lg font-medium text-gray-700 mb-2">Organization Name</label>
                    <input type="text" id="org-name" name="orgName" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" required>
                </div>
                <div class="form-group">
                    <label for="org-contact-person" class="block text-lg font-medium text-gray-700 mb-2">Contact Person</label>
                    <input type="text" id="org-contact-person" name="orgContactPerson" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" required>
                </div>
                <div class="form-group">
                    <label for="org-email" class="block text-lg font-medium text-gray-700 mb-2">Organization Email</label>
                    <input type="email" id="org-email" name="orgEmail" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" required>
                </div>
            `;
        }
    }

    // Only run donations page specific JS if elements exist
    if (document.getElementById('donations-content')) {
        if (donorTypeDropdown) {
            donorTypeDropdown.addEventListener('change', updateDonorDetailsInputs);
            updateDonorDetailsInputs(); // Call on load to set initial state
        }

        // Handle initial form state based on URL parameters for donations page title
        const urlParams = new URLSearchParams(window.location.search);
        const nameParam = urlParams.get('cause'); // donor target name from query

        const mainDonationTitle = document.querySelector('.gallery-hero-title');
        if (mainDonationTitle) {
            if (nameParam) {
                mainDonationTitle.innerHTML = `Donate for: ${decodeURIComponent(nameParam)}`;
            } else {
                mainDonationTitle.textContent = "Your Help Matters Now";
            }
        }

        
        // Step 1: Donor & Amount (Event listener only if step1 form exists)
        if (donationFormStep1) {
            // Pre-filled amount buttons
            document.querySelectorAll('.btn-amount-select').forEach(button => {
                button.addEventListener('click', function() {
                    const amountInput = document.getElementById('donation-amount');
                    if (amountInput) {
                        amountInput.value = this.dataset.amount;
                    }
                    // De-select all buttons
                    document.querySelectorAll('.btn-amount-select').forEach(btn => btn.classList.remove('active'));
                    // Select the current button
                    this.classList.add('active');
                });
            });

            donationFormStep1.addEventListener('submit', function(event) {
                event.preventDefault();
                // Simple validation based on donor type
                const donationAmountInput = document.getElementById('donation-amount');
                if (!donationAmountInput || !donationAmountInput.value || parseFloat(donationAmountInput.value) <= 0) {
                    alert('Please enter a valid donation amount.');
                    return;
                }

                const donorType = donorTypeDropdown.value;
                let isValid = true;

                if (donorType === 'individual') {
                    const donorName = document.getElementById('donor-name');
                    const donorEmail = document.getElementById('donor-email');
                    if (!donorName || !donorName.value || !donorEmail || !donorEmail.value) {
                        isValid = false;
                        alert('Please enter your name and email.');
                    }
                } else if (donorType === 'organization') {
                    const orgName = document.getElementById('org-name');
                    const orgContactPerson = document.getElementById('org-contact-person');
                    const orgEmail = document.getElementById('org-email');
                    if (!orgName || !orgName.value || !orgContactPerson || !orgContactPerson.value || !orgEmail || !orgEmail.value) {
                        isValid = false;
                        alert('Please enter organization name, contact person, and email.');
                    }
                }
                // For anonymous, no extra fields are required for validation here

                if (isValid) {
                    navigateToStep(2);
                    if (nextStep3Btn) nextStep3Btn.disabled = true; // Disable next button until crypto is selected
                }
            });
        }

// Define crypto data directly (no fetch needed)
const cryptoData = [
  {
    "ticker": "BTC",
    "name": "Bitcoin",
    "initials": "BTC",
    "displayType": "BTC",
    "type": "Coin",
    "network": "Bitcoin Network",
    "address": "bc1q0erz0wxcljfzfusk9kpclftkusapqem3f0drvv",
    "icon": "Images/bitcoin.png",
    "qrCodeUrl": "https://i.pinimg.com/736x/7c/e1/46/7ce1466d5969a3c3c151a4c29b01ed87.jpg"
  },
  {
    "ticker": "USDT_ERC20",
    "name": "Tether",
    "initials": "USDT",
    "displayType": "ERC 20",
    "type": "ERC 20",
    "network": "ERC-20",
    "address": "0x71af746171fd5aeBf42D50Ef7C08C3536E96c04D",
    "icon": "Images/tether.png",
    "qrCodeUrl": "https://i.pinimg.com/736x/65/78/75/657875e3ec4d8162dcacb106f0db2809.jpg"
  },
  {
    "ticker": "ETH",
    "name": "Ethereum",
    "initials": "ETH",
    "displayType": "ETH",
    "type": "Coin",
    "network": "ERC-20",
    "address": "0x71af746171fd5aeBf42D50Ef7C08C3536E96c04D",
    "icon": "Images/ethereum.png",
    "qrCodeUrl": "https://i.pinimg.com/736x/65/78/75/657875e3ec4d8162dcacb106f0db2809.jpg"
  },
  {
    "ticker": "USDC_ERC20",
    "name": "USD Coin",
    "initials": "USDC",
    "displayType": "ERC 20",
    "type": "ERC 20",
    "network": "ERC-20",
    "address": "0x71af746171fd5aeBf42D50Ef7C08C3536E96c04D",
    "icon": "Images/usd-coin.png",
    "qrCodeUrl": "https://i.pinimg.com/736x/65/78/75/657875e3ec4d8162dcacb106f0db2809.jpg"
  }
];


// Populate crypto dropdown
if (cryptoSelect) {
    cryptoData.forEach(crypto => {
        const option = document.createElement('option');
        option.value = crypto.ticker;
        option.textContent = `${crypto.name} (${crypto.ticker} on ${crypto.network})`;

        // Attach metadata for later use
        option.dataset.name = crypto.name;
        option.dataset.address = crypto.address;
        option.dataset.qr = crypto.qrCodeUrl;
        option.dataset.network = crypto.network;
        option.dataset.icon = crypto.icon;        // ✅ coin image
        option.dataset.initials = crypto.initials; // ✅ short symbol (BTC, ETH, etc.)
        option.dataset.type = crypto.type;         // ✅ Coin / Token
        option.dataset.displayType = crypto.displayType;         // ✅ Coin / Token

        cryptoSelect.appendChild(option);
    });

    // Enable/disable Next button based on selection
    cryptoSelect.addEventListener('change', function () {
        if (this.value && nextStep3Btn) {
            nextStep3Btn.disabled = false;
        } else if (nextStep3Btn) {
            nextStep3Btn.disabled = true;
        }
    });
}


// Step 2: Select Crypto navigation
if (nextStep3Btn) {
    nextStep3Btn.addEventListener('click', function () {
        const selectedCryptoOption = cryptoSelect.options[cryptoSelect.selectedIndex];
        if (selectedCryptoOption && selectedCryptoOption.value) {
            // Update display in Step 3
            if (cryptoNameDisplay) {
                cryptoNameDisplay.textContent = selectedCryptoOption.dataset.name || selectedCryptoOption.value;
            }
            if (walletAddressDisplay) {
                walletAddressDisplay.textContent = selectedCryptoOption.dataset.address;
            }
            if (qrCodeImg) {
                qrCodeImg.src = selectedCryptoOption.dataset.qr;
            }

            // ✅ Update Coin Info Component
            const coinIcon = document.getElementById("coinIcon");
            const coinInitials = document.getElementById("coinInitials");
            const coinType = document.getElementById("coinType");
            const cryptoType = document.getElementById("crypto-type-display");

            if (coinIcon) {
                coinIcon.src = selectedCryptoOption.dataset.icon || "";
                coinIcon.alt = selectedCryptoOption.dataset.name || "Coin Icon";
            }
            if (coinInitials) {
                coinInitials.textContent = selectedCryptoOption.dataset.initials || selectedCryptoOption.value;
            }
            if (coinType) {
                coinType.textContent = selectedCryptoOption.dataset.type || "Coin";
            }
            if (cryptoType) {
                cryptoType.textContent = selectedCryptoOption.dataset.displayType || "Coin";
            }

            // Navigate to Step 3
            navigateToStep(3);
        } else {
            alert('Please select a cryptocurrency to proceed.');
        }
    });
}



        if (backStep1Btn) { // Ensure button exists
            backStep1Btn.addEventListener('click', () => navigateToStep(1));
        }

        // Copy wallet address functionality
if (copyButton && walletAddressDisplay) {
    copyButton.addEventListener('click', () => {
        const textToCopy = walletAddressDisplay.textContent;
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                console.log('Wallet address copied to clipboard!');

                // Change button icon temporarily
                const originalHtml = copyButton.innerHTML; 
                copyButton.innerHTML = '<i class="fas fa-check-circle mr-2"></i>';
                setTimeout(() => {
                    copyButton.innerHTML = originalHtml; 
                }, 2000);

                // Show success overlay
                const overlay = document.getElementById('copy-success-overlay');
                if (overlay) {
                    overlay.style.display = 'flex';
                }

                // Handle overlay close button
                const closeBtn = document.getElementById('close-overlay-btn');
                if (closeBtn) {
                    closeBtn.addEventListener('click', () => {
                        overlay.style.display = 'none';
                    });
                }
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy address. Please copy it manually: ' + textToCopy);
            });
    });
}


        // Step 3: Proof of Donation navigation
        if (backStep2Btn) { // Ensure button exists
            backStep2Btn.addEventListener('click', () => {
                navigateToStep(2);
                // Re-enable the next button for Step 2 if a crypto was previously selected
                if (cryptoSelect && cryptoSelect.value && nextStep3Btn) {
                    nextStep3Btn.disabled = false;
                }
            });
        }

        // Proof upload preview logic
        if (proofUpload) { // Ensure input exists
            proofUpload.addEventListener('change', function() {
                const file = this.files[0];
                if (file && file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        if (proofPreviewImg && proofPreviewContainer) {
                            proofPreviewImg.src = e.target.result;
                            proofPreviewContainer.classList.remove('hidden');
                        }
                    };
                    reader.readAsDataURL(file);
                } else {
                    if (proofPreviewContainer) {
                        proofPreviewContainer.classList.add('hidden');
                    }
                    if (proofPreviewImg) {
                        proofPreviewImg.src = '#'; // Reset image source
                    }
                    if (file) { // Alert if it's not an image (e.g., PDF)
                        alert('Only image previews are supported. You can still upload your file.');
                    }
                }
            });
        }

        // Final Donation Form Submission (proofForm is the form in step 3)
const proofForm = document.getElementById('proof-form');
if (proofForm) {
    proofForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Ensure proof file exists before continuing
        const proofUpload = document.getElementById('proof-upload');
        const proofFile = proofUpload ? proofUpload.files[0] : null;

        if (!proofFile) {
            alert("Please upload a proof of payment before submitting your donation.");
            proofUpload.focus();
            return; // Stop submission
        }

        // Gather all data from previous steps and current step
        const donationAmountInput = document.getElementById('donation-amount');
        const donationAmount = donationAmountInput ? parseFloat(donationAmountInput.value) : 0;
        const donorType = donorTypeDropdown.value;
        
        let donorName = '';
        let donorEmail = '';
        let donorLocation = ''; // Will be built from country/state
        let organizationDetails = {};

        if (donorType === 'individual') {
            const donorNameEl = document.getElementById('donor-name');
            const donorEmailEl = document.getElementById('donor-email');
            donorName = donorNameEl ? donorNameEl.value : '';
            donorEmail = donorEmailEl ? donorEmailEl.value : '';
        } else if (donorType === 'organization') {
            const orgNameEl = document.getElementById('org-name');
            const orgContactPersonEl = document.getElementById('org-contact-person');
            const orgEmailEl = document.getElementById('org-email');
            organizationDetails = {
                orgName: orgNameEl ? orgNameEl.value : '',
                orgContactPerson: orgContactPersonEl ? orgContactPersonEl.value : '',
                orgEmail: orgEmailEl ? orgEmailEl.value : ''
            };
            donorName = organizationDetails.orgName; // Use org name for donor wall display
            donorEmail = organizationDetails.orgEmail; // Use org email for donor wall display
        }

        const isAnonymous = donorTypeDropdown?.value === "anonymous";
        const causeParam = urlParams.get("cause") || null;
        const caseIdParam = urlParams.get("caseId") || null;

        // For anonymous, name and email remain empty or "Anonymous"
        const selectedCountry = document.getElementById('donor-country') ? document.getElementById('donor-country').value : '';
        const selectedState = document.getElementById('donor-state') ? document.getElementById('donor-state').value : '';
        if (selectedCountry) {
            donorLocation = selectedState ? `${selectedState}, ${selectedCountry}` : selectedCountry;
        }

        const selectedCryptoOption = cryptoSelect.options[cryptoSelect.selectedIndex];
        const cryptoTicker = selectedCryptoOption ? selectedCryptoOption.value : '';

        // Determine the cause based on URL param or default
        let cause = 'General Fund';
        if (causeParam) {
            cause = decodeURIComponent(causeParam);
        } else if (caseIdParam) {
            cause = `Case ${decodeURIComponent(caseIdParam)}`; // Specific case ID
        }

        const finalDonationData = {
            donorType: donorType,
            donorDisplayName: isAnonymous ? 'Anonymous' : (donorName || 'N/A'),
            donorContactEmail: isAnonymous ? 'N/A' : (donorEmail || 'N/A'),
            organizationDetails: donorType === 'organization' ? organizationDetails : undefined,
            donorLocation: isAnonymous ? 'N/A' : (donorLocation || 'N/A'),
            amount: donationAmount,
            currency: cryptoTicker,
            cause: cause,
            timestamp: new Date().toISOString()
            // For proofFile, you'd typically send it as FormData to a backend that handles file uploads
        };
        
        console.log('Final donation details submitted:', finalDonationData);
        if (proofFile) {
            console.log('Proof file:', proofFile.name, proofFile.type);
        }

        // Donation Success Overlay functionality
        const donationSuccessOverlay = document.getElementById("donation-success-overlay");
        const donationSuccessClose = document.getElementById("donation-success-close");

        // Show success message and reset the entire donation flow
        if (donationSuccessOverlay) {
            donationSuccessOverlay.style.display = "flex"; // Show overlay
        }
        if (donationFormStep3) {
            donationFormStep3.classList.add('hidden'); // Hide the current step's form
        }


                // Close button action (user clicks "Got it")
                if (donationSuccessClose) {
                donationSuccessClose.addEventListener("click", () => {
                    if (donationSuccessOverlay) {
                    donationSuccessOverlay.style.display = "none"; // Hide overlay
                    }

                    // Reset donation flow back to step 1
                    navigateToStep(1); // Go back to the first step

                    // Reset all form elements after full completion
                    if (donationFormStep1) donationFormStep1.reset();

                    // Reset active state on amount buttons
                    document.querySelectorAll('.btn-amount-select').forEach(btn => btn.classList.remove('active'));

                    if (cryptoSelect) cryptoSelect.value = ''; // Reset crypto selection
                    if (nextStep3Btn) nextStep3Btn.disabled = true; // Disable next button again

                    // Reset file input preview
                    if (proofUpload) {
                    proofUpload.value = '';
                    if (proofPreviewContainer) proofPreviewContainer.classList.add('hidden');
                    if (proofPreviewImg) proofPreviewImg.src = '#';
                    }

                    updateDonorDetailsInputs(); // Reset donor type specific inputs
                });
                }

                // This is where the actual API call to update the donation list would go.
                // You'd likely send finalDonationData to a server endpoint.
                // For now, we simulate success and repopulate mock data.
                populateDonorWall(); 
            });
        }
        

    // Location Dropdown Logic (for donations.html)
    const countrySelect = document.getElementById('donor-country');
    const stateSelect = document.getElementById('donor-state');

// Inline JSON data (instead of fetching)
const countriesData = [
  {
    "country": "United States",
    "states": [
      "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
      "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
      "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
      "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
      "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma",
      "Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee",
      "Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"
    ]
  },
  {
    "country": "Canada",
    "states": ["Alberta","British Columbia","Manitoba","New Brunswick",
      "Newfoundland and Labrador","Nova Scotia","Ontario",
      "Prince Edward Island","Quebec","Saskatchewan"]
  },
  {
    "country": "Mexico",
    "states": ["Aguascalientes","Baja California","Baja California Sur","Campeche",
      "Chiapas","Chihuahua","Coahuila","Colima","Durango","Guanajuato","Guerrero",
      "Hidalgo","Jalisco","México","Michoacán","Morelos","Nayarit","Nuevo León",
      "Oaxaca","Puebla","Querétaro","Quintana Roo","San Luis Potosí","Sinaloa",
      "Sonora","Tabasco","Tamaulipas","Tlaxcala","Veracruz","Yucatán","Zacatecas"]
  },
  {
    "country": "Brazil",
    "states": ["Acre","Alagoas","Amapá","Amazonas","Bahia","Ceará","Distrito Federal",
      "Espírito Santo","Goiás","Maranhão","Mato Grosso","Mato Grosso do Sul",
      "Minas Gerais","Pará","Paraíba","Paraná","Pernambuco","Piauí","Rio de Janeiro",
      "Rio Grande do Norte","Rio Grande do Sul","Rondônia","Roraima","Santa Catarina",
      "São Paulo","Sergipe","Tocantins"]
  },
  {
    "country": "Argentina",
    "states": ["Buenos Aires","Catamarca","Chaco","Chubut","Córdoba","Corrientes",
      "Entre Ríos","Formosa","Jujuy","La Pampa","La Rioja","Mendoza","Misiones",
      "Neuquén","Río Negro","Salta","San Juan","San Luis","Santa Cruz","Santa Fe",
      "Santiago del Estero","Tierra del Fuego","Tucumán"]
  },
  {
    "country": "United Kingdom",
    "states": ["England","Scotland","Wales","Northern Ireland"]
  },
  {
    "country": "France",
    "states": ["Auvergne-Rhône-Alpes","Bourgogne-Franche-Comté","Brittany",
      "Centre-Val de Loire","Corsica","Grand Est","Hauts-de-France","Île-de-France",
      "Normandy","Nouvelle-Aquitaine","Occitania","Pays de la Loire",
      "Provence-Alpes-Côte d'Azur"]
  },
  {
    "country": "Germany",
    "states": ["Baden-Württemberg","Bavaria","Berlin","Brandenburg","Bremen","Hamburg",
      "Hesse","Lower Saxony","Mecklenburg-Vorpommern","North Rhine-Westphalia",
      "Rhineland-Palatinate","Saarland","Saxony","Saxony-Anhalt","Schleswig-Holstein",
      "Thuringia"]
  },
  {
    "country": "Italy",
    "states": ["Abruzzo","Aosta Valley","Apulia","Basilicata","Calabria","Campania",
      "Emilia-Romagna","Friuli-Venezia Giulia","Lazio","Liguria","Lombardy","Marche",
      "Molise","Piedmont","Sardinia","Sicily","Tuscany","Trentino-Alto Adige","Umbria",
      "Veneto"]
  },
  {
    "country": "Spain",
    "states": ["Andalusia","Aragon","Asturias","Balearic Islands","Basque Country",
      "Canary Islands","Cantabria","Castile and León","Castile-La Mancha","Catalonia",
      "Extremadura","Galicia","La Rioja","Madrid","Murcia","Navarre","Valencian Community"]
  },
  {
    "country": "Nigeria",
    "states": ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
      "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa",
      "Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger",
      "Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara",
      "Federal Capital Territory"]
  },
  {
    "country": "South Africa",
    "states": ["Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo",
      "Mpumalanga","North West","Northern Cape","Western Cape"]
  },
  {
    "country": "Egypt",
    "states": ["Alexandria","Aswan","Asyut","Beheira","Beni Suef","Cairo","Dakahlia",
      "Damietta","Fayoum","Gharbia","Giza","Ismailia","Kafr El Sheikh","Luxor","Matruh",
      "Minya","Monufia","New Valley","North Sinai","Port Said","Qalyubia","Qena",
      "Red Sea","Sharqia","Sohag","South Sinai","Suez"]
  },
  {
    "country": "India",
    "states": ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
      "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
      "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha",
      "Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
      "Uttarakhand","West Bengal"]
  },
  {
    "country": "China",
    "states": ["Anhui","Fujian","Gansu","Guangdong","Guizhou","Hainan","Hebei",
      "Heilongjiang","Henan","Hubei","Hunan","Jiangsu","Jiangxi","Jilin","Liaoning",
      "Qinghai","Shaanxi","Shandong","Shanxi","Sichuan","Yunnan","Zhejiang","Chongqing",
      "Beijing","Shanghai","Tianjin","Inner Mongolia","Guangxi","Tibet","Ningxia",
      "Xinjiang"]
  },
  {
    "country": "Japan",
    "states": ["Hokkaido","Aomori","Iwate","Miyagi","Akita","Yamagata","Fukushima",
      "Ibaraki","Tochigi","Gunma","Saitama","Chiba","Tokyo","Kanagawa","Niigata",
      "Toyama","Ishikawa","Fukui","Yamanashi","Nagano","Gifu","Shizuoka","Aichi","Mie",
      "Shiga","Kyoto","Osaka","Hyogo","Nara","Wakayama","Tottori","Shimane","Okayama",
      "Hiroshima","Yamaguchi","Tokushima","Kagawa","Ehime","Kochi","Fukuoka","Saga",
      "Nagasaki","Kumamoto","Oita","Miyazaki","Kagoshima","Okinawa"]
  },
  {
    "country": "Australia",
    "states": ["New South Wales","Victoria","Queensland","South Australia",
      "Western Australia","Tasmania","Australian Capital Territory","Northern Territory"]
  }
];

// Only run if elements exist
if (countrySelect && stateSelect) {
  // Populate countries
  countriesData.forEach(countryData => {
    const option = document.createElement('option');
    option.value = countryData.country;
    option.textContent = countryData.country;
    countrySelect.appendChild(option);
  });

  // Event listener for country change
  countrySelect.addEventListener('change', (e) => {
    const selectedCountryName = e.target.value;
    stateSelect.innerHTML = '<option value="">Select State</option>'; // Reset states
    stateSelect.disabled = true; // Disable until a country with states is chosen

    const selectedCountryData = countriesData.find(c => c.country === selectedCountryName);
    if (selectedCountryData && selectedCountryData.states && selectedCountryData.states.length > 0) {
      selectedCountryData.states.sort().forEach(state => { // Sort alphabetically
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
      });
      stateSelect.disabled = false;
    }
  });
}

    } // End of if (document.getElementById('donations-content'))
});


// JavaScript
const track = document.getElementById("nike-carousel-track");
const prevBtn = document.getElementById("nike-prev");
const nextBtn = document.getElementById("nike-next");
const dotsContainer = document.getElementById("nike-dots");
const cards = track.querySelectorAll(".nike-news-card");

let currentIndex = 0;

// Generate dots
cards.forEach((_, idx) => {
  const dot = document.createElement("span");
  dot.classList.add("nike-dot");
  if (idx === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    currentIndex = idx;
    updateCarousel();
  });
  dotsContainer.appendChild(dot);
});

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth + 30; // + gap
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

  const dots = dotsContainer.querySelectorAll(".nike-dot");
  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentIndex].classList.add("active");

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === cards.length - 1;
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) currentIndex--;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < cards.length - 1) currentIndex++;
  updateCarousel();
});

// Init
updateCarousel();












document.getElementById("nike-subscribe-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const emailField = document.getElementById("nike-subscribe-email");
  const feedback = document.getElementById("nike-subscribe-feedback");
  const email = emailField.value.trim();

  // Basic email regex
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  // Helper to show feedback with auto-hide
  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `nike-subscribe-feedback ${type}`;
    feedback.style.display = "block";

    // Hide after 4 seconds
    setTimeout(() => {
      feedback.style.display = "none";
    }, 4000);
  }

  if (!emailRegex.test(email)) {
    showFeedback("Please enter a valid email address.", "error");
    return;
  }

  // Simulate API call (replace with real API later)
  setTimeout(() => {
    showFeedback("Thank you for subscribing! You’re now part of the change.", "success");
    emailField.value = "";
  }, 2000);
});
