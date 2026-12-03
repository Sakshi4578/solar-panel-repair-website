/* ==========================================
   VIJAY AGENCIES - Main JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // PRELOADER
    // ==========================================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });
    // Fallback: hide preloader after 3 seconds max
    setTimeout(() => { preloader.classList.add('hidden'); }, 3000);

    // ==========================================
    // THEME TOGGLE (Day / Night)
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('vijay-theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('vijay-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeIcon.style.color = '#fdd835';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeIcon.style.color = '';
        }
    }

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // NAVBAR SCROLL EFFECTS
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section, .hero-section');
    const navLinkItems = navLinks.querySelectorAll('a');

    window.addEventListener('scroll', () => {
        // Navbar background
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        // Back to top button
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Back to top
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // HERO PARTICLES
    // ==========================================
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }

    // ==========================================
    // SOLAR QUOTES CAROUSEL
    // ==========================================
    const solarQuotes = [
        { text: "The sun is the only safe nuclear reactor, situated 93 million miles away.", author: "— Stephanie Mills" },
        { text: "Solar power is the last energy resource that isn't owned yet — nobody taxes the sun yet.", author: "— Bonnie Raitt" },
        { text: "The use of solar energy has not been opened up because the oil industry does not own the sun.", author: "— Ralph Nader" },
        { text: "Every 24 hours, enough sunlight touches the Earth to provide energy for the entire planet for 24 years.", author: "— Martha Maeda" },
        { text: "I'd put my money on the sun and solar energy. What a source of power! I hope we don't have to wait until oil and coal run out.", author: "— Thomas Edison" },
        { text: "The sun, with all those planets revolving around it, can still ripen a bunch of grapes as if it had nothing else to do.", author: "— Galileo Galilei" },
        { text: "Sunshine is a free fuel, and it will never run out. Invest in solar today for a brighter tomorrow.", author: "— Vijay Agencies" },
        { text: "Going solar is not just about saving money — it's about saving the planet for future generations.", author: "— Vijay Agencies" }
    ];

    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    const quoteDots = document.getElementById('quoteDots');
    let currentQuote = 0;

    // Create dots
    solarQuotes.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('quote-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showQuote(i));
        quoteDots.appendChild(dot);
    });

    function showQuote(index) {
        currentQuote = index;
        const quoteCard = document.getElementById('quoteCard');
        quoteCard.style.opacity = '0';
        quoteCard.style.transform = 'translateY(10px)';

        setTimeout(() => {
            quoteText.textContent = solarQuotes[index].text;
            quoteAuthor.textContent = solarQuotes[index].author;
            quoteCard.style.opacity = '1';
            quoteCard.style.transform = 'translateY(0)';
        }, 300);

        document.querySelectorAll('.quote-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    showQuote(0);
    setInterval(() => {
        currentQuote = (currentQuote + 1) % solarQuotes.length;
        showQuote(currentQuote);
    }, 5000);

    // ==========================================
    // COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const increment = target / 60;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 30);
        });
        countersAnimated = true;
    }

    // ==========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // Supports: animate-on-scroll (slide up),
    //           animate-pop (scale bounce),
    //           animate-slide-left / animate-slide-right,
    //           animate-flip, animate-zoom
    // ==========================================
    const animClasses = [
        'animate-on-scroll',
        'animate-pop',
        'animate-slide-left',
        'animate-slide-right',
        'animate-flip',
        'animate-zoom'
    ];

    const observerOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));

                // Check if hero stats are visible
                if (entry.target.closest('.hero-section') || entry.target.querySelector('.stat-number')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    // Observe all animation elements
    animClasses.forEach(cls => {
        document.querySelectorAll('.' + cls).forEach(el => {
            observer.observe(el);
        });
    });

    // ==========================================
    // SOLAR CALCULATOR — Accurate Engine
    // Uses Gorakhpur solar irradiance, real losses,
    // PM Surya Ghar 2024 subsidy, panel degradation,
    // electricity rate escalation, and CO₂ factors.
    // ==========================================
    const monthlyBillInput = document.getElementById('monthlyBill');
    const billSlider = document.getElementById('billSlider');

    // Sync slider and input
    billSlider.addEventListener('input', () => {
        monthlyBillInput.value = billSlider.value;
    });
    monthlyBillInput.addEventListener('input', () => {
        const val = parseInt(monthlyBillInput.value);
        if (val >= 300 && val <= 25000) {
            billSlider.value = val;
        }
    });

    document.getElementById('calculateBtn').addEventListener('click', calculateSolar);

    function calculateSolar() {
        const monthlyBill = parseFloat(monthlyBillInput.value);
        const electricityRate = parseFloat(document.getElementById('electricityRate').value);
        const roofArea = parseFloat(document.getElementById('roofArea').value);
        const category = document.getElementById('category').value;
        const panelType = document.getElementById('panelType').value;
        const phaseType = document.getElementById('phaseType').value;
        const roofType = document.getElementById('roofType').value;

        if (!monthlyBill || monthlyBill < 300) {
            showToast('Please enter a valid monthly bill (minimum ₹300)');
            return;
        }
        if (!electricityRate || electricityRate < 2) {
            showToast('Please enter a valid electricity rate');
            return;
        }

        // ---- GORAKHPUR SOLAR IRRADIANCE DATA ----
        // Gorakhpur (26.76°N, 83.37°E) — Annual avg GHI ≈ 4.5 kWh/m²/day
        // Monthly averages (kWh/m²/day):
        const monthlyIrradiance = {
            jan: 3.8, feb: 4.5, mar: 5.3, apr: 5.8, may: 5.9,
            jun: 4.9, jul: 3.8, aug: 3.9, sep: 4.4, oct: 4.6,
            nov: 4.1, dec: 3.6
        };
        const avgPeakSunHours = Object.values(monthlyIrradiance).reduce((a, b) => a + b, 0) / 12;
        // avgPeakSunHours ≈ 4.55

        // ---- SYSTEM LOSS FACTORS ----
        // Temperature coefficient loss (Gorakhpur avg temp ~30°C, peak ~45°C)
        const avgAmbientTemp = 30;
        const noct = 45; // Nominal Operating Cell Temp
        const cellTemp = avgAmbientTemp + ((noct - 20) / 800) * 800; // simplified ≈ avgAmbient + 25
        const tempCoefficient = -0.0035; // -0.35%/°C for mono PERC
        const stcTemp = 25;
        const tempLoss = Math.abs(tempCoefficient * (cellTemp - stcTemp));

        // Other losses
        const inverterEfficiency = 0.97; // 97% for good string inverter
        const wiringLoss = 0.02;         // 2% DC + AC wiring losses
        const soilingLoss = 0.03;        // 3% avg dust/soiling (Gorakhpur is dusty)
        const mismatchLoss = 0.02;       // 2% module mismatch
        const shadingLoss = 0.01;        // 1% minor shading
        const availabilityLoss = 0.01;   // 1% grid downtime / system availability

        let totalDerate = (1 - tempLoss) * inverterEfficiency *
                          (1 - wiringLoss) * (1 - soilingLoss) *
                          (1 - mismatchLoss) * (1 - shadingLoss) *
                          (1 - availabilityLoss);

        // Panel type adjustments
        let panelWatt = 540;
        let panelLabel = '540W Mono PERC';
        let bifacialGain = 0;
        if (panelType === 'bifacial') {
            bifacialGain = 0.10; // 10% rear-side gain (conservative)
            panelWatt = 545;
            panelLabel = '545W Bifacial';
        } else if (panelType === 'poly') {
            panelWatt = 335;
            panelLabel = '335W Polycrystalline';
            totalDerate *= 0.97; // slightly lower efficiency handling
        }

        // Roof type adjustment (metal/asbestos may have tilt/ventilation issues)
        let roofFactor = 1.0;
        if (roofType === 'metal') roofFactor = 0.97;
        if (roofType === 'asbestos') roofFactor = 0.95;

        const effectiveDerate = totalDerate * roofFactor * (1 + bifacialGain);
        const tempDeratePercent = (1 - effectiveDerate) * 100;

        // ---- SIZING CALCULATION ----
        const monthlyUnits = monthlyBill / electricityRate;
        const dailyUnits = monthlyUnits / 30;

        // Daily generation per kW = peakSunHours × derate factor
        const dailyGenPerKW = avgPeakSunHours * effectiveDerate;
        let recommendedKW = dailyUnits / dailyGenPerKW;

        // Round to nearest 0.5 kW
        recommendedKW = Math.round(recommendedKW * 2) / 2;
        if (recommendedKW < 1) recommendedKW = 1;

        // Phase constraint
        if (phaseType === 'single' && recommendedKW > 5) {
            recommendedKW = 5;
        }

        // Roof area constraint (~100 sq.ft per kW for mono, ~130 for poly)
        const sqftPerKW = panelType === 'poly' ? 130 : 100;
        const maxSizeByRoof = Math.floor(roofArea / sqftPerKW * 2) / 2;
        if (recommendedKW > maxSizeByRoof) {
            recommendedKW = maxSizeByRoof;
        }
        if (recommendedKW < 1) recommendedKW = 1;

        // Number of panels
        const numPanels = Math.ceil((recommendedKW * 1000) / panelWatt);

        // Actual system size based on rounded panel count
        const actualKW = (numPanels * panelWatt) / 1000;

        // ---- MONTHLY GENERATION (month-by-month average) ----
        let annualGeneration = 0;
        for (const month in monthlyIrradiance) {
            const daysInMonth = 30.44; // average
            const dailyGen = actualKW * monthlyIrradiance[month] * effectiveDerate;
            annualGeneration += dailyGen * daysInMonth;
        }
        const monthlyGeneration = Math.round(annualGeneration / 12);
        const yearlyGeneration = Math.round(annualGeneration);

        // ---- COST CALCULATION (2025-2026 Indian market rates) ----
        // Rates include panels, inverter, mounting, wiring, installation, taxes
        let costPerKW;
        if (category === 'residential') {
            if (actualKW <= 3) costPerKW = 60000;
            else if (actualKW <= 5) costPerKW = 55000;
            else costPerKW = 50000;
        } else if (category === 'commercial') {
            if (actualKW <= 10) costPerKW = 52000;
            else costPerKW = 48000;
        } else if (category === 'industrial') {
            costPerKW = 45000;
        } else {
            costPerKW = 50000; // institutional
        }

        // Panel type cost adjustment
        if (panelType === 'bifacial') costPerKW += 4000;
        if (panelType === 'poly') costPerKW -= 5000;

        // Roof type cost adjustment (metal/asbestos need different mounting)
        if (roofType === 'metal') costPerKW += 2000;
        if (roofType === 'asbestos') costPerKW += 3000;

        const systemCost = Math.round(actualKW * costPerKW);

        // ---- GOVERNMENT SUBSIDY (PM Surya Ghar Muft Bijli Yojana) ----
        // Only for residential grid-connected rooftop solar ≤ 10 kW
        let subsidy = 0;
        let subsidyNote = '';
        if (category === 'residential') {
            if (actualKW <= 2) {
                subsidy = Math.round(actualKW * 30000);
            } else if (actualKW <= 3) {
                subsidy = 60000 + Math.round((actualKW - 2) * 18000);
            } else {
                // Max subsidy capped at ₹78,000
                subsidy = 78000;
            }
            subsidyNote = `₹30K/kW (≤2kW) + ₹18K/kW (2-3kW), max ₹78,000`;
        } else {
            subsidyNote = 'Subsidy only for residential consumers';
        }

        const netCost = systemCost - subsidy;

        // ---- SAVINGS CALCULATION ----
        const coveredUnits = Math.min(monthlyGeneration, monthlyUnits);
        const monthlySavings = Math.round(coveredUnits * electricityRate);
        const savingsPercent = Math.round((coveredUnits / monthlyUnits) * 100);

        // ---- PAYBACK PERIOD (with 5% annual electricity price escalation) ----
        let cumulativeSavings = 0;
        let paybackMonths = 0;
        const degradationRate = 0.005; // 0.5% annual panel degradation
        const rateEscalation = 0.05;   // 5% annual electricity rate hike
        let currentRate = electricityRate;
        let currentGenFactor = 1.0;

        for (let month = 1; month <= 300; month++) { // max 25 years
            if (month % 12 === 1 && month > 1) {
                currentRate *= (1 + rateEscalation);
                currentGenFactor *= (1 - degradationRate);
            }
            const thisMonthGen = monthlyGeneration * currentGenFactor;
            const thisMonthCover = Math.min(thisMonthGen, monthlyUnits);
            cumulativeSavings += thisMonthCover * currentRate;
            if (cumulativeSavings >= netCost && paybackMonths === 0) {
                paybackMonths = month;
            }
        }

        const paybackYears = (paybackMonths / 12).toFixed(1);

        // ---- 25-YEAR NET PROFIT ----
        let totalSavings25 = 0;
        currentRate = electricityRate;
        currentGenFactor = 1.0;
        for (let year = 1; year <= 25; year++) {
            const yearGen = yearlyGeneration * currentGenFactor;
            const yearCoveredUnits = Math.min(yearGen, monthlyUnits * 12);
            totalSavings25 += yearCoveredUnits * currentRate;
            currentRate *= (1 + rateEscalation);
            currentGenFactor *= (1 - degradationRate);
        }
        // Subtract maintenance cost (~₹2,000/kW/year)
        const maintenanceCost25 = actualKW * 2000 * 25;
        const netProfit25 = Math.round(totalSavings25 - netCost - maintenanceCost25);

        // ---- CO₂ OFFSET ----
        // India grid emission factor ≈ 0.82 kg CO₂ per kWh (CEA 2023)
        const co2FactorPerUnit = 0.82; // kg CO₂/kWh
        let totalGeneration25 = 0;
        currentGenFactor = 1.0;
        for (let year = 1; year <= 25; year++) {
            totalGeneration25 += yearlyGeneration * currentGenFactor;
            currentGenFactor *= (1 - degradationRate);
        }
        const co2OffsetTons = (totalGeneration25 * co2FactorPerUnit / 1000).toFixed(1);
        const treesEquivalent = Math.round(totalGeneration25 * co2FactorPerUnit / 21); // ~21 kg CO₂/tree/year

        // ---- DISPLAY RESULTS ----
        document.getElementById('peakSunHrs').textContent = avgPeakSunHours.toFixed(1);
        document.getElementById('tempDerate').textContent = `~${tempDeratePercent.toFixed(0)}% total losses`;

        document.getElementById('sysSize').textContent = actualKW.toFixed(1) + ' kW';
        document.getElementById('sysSizeSub').textContent = `Covers ~${savingsPercent}% of your consumption`;

        document.getElementById('numPanels').textContent = numPanels + ' panels';
        document.getElementById('numPanelsSub').textContent = panelLabel + ' each';

        document.getElementById('monthlyGen').textContent = monthlyGeneration + ' units/month';
        document.getElementById('monthlyGenSub').textContent = `~${yearlyGeneration.toLocaleString('en-IN')} units/year (Year 1)`;

        document.getElementById('sysCost').textContent = '₹' + systemCost.toLocaleString('en-IN');
        document.getElementById('sysCostSub').textContent = `@ ₹${costPerKW.toLocaleString('en-IN')}/kW (incl. installation)`;

        document.getElementById('govSubsidy').textContent = category === 'residential' ? '₹' + subsidy.toLocaleString('en-IN') : 'N/A';
        document.getElementById('govSubsidySub').textContent = subsidyNote;

        document.getElementById('netCost').textContent = '₹' + netCost.toLocaleString('en-IN');

        document.getElementById('monthlySavings').textContent = '₹' + monthlySavings.toLocaleString('en-IN') + '/mo';
        document.getElementById('monthlySavingsSub').textContent = `${coveredUnits} of ${Math.round(monthlyUnits)} units covered`;

        document.getElementById('payback').textContent = paybackYears + ' years';
        document.getElementById('paybackSub').textContent = `~${paybackMonths} months (incl. rate hike)`;

        document.getElementById('totalSavings').textContent = '₹' + netProfit25.toLocaleString('en-IN');
        document.getElementById('totalSavingsSub').textContent = `After subtracting investment & maintenance`;

        document.getElementById('co2Offset').textContent = co2OffsetTons + ' tonnes';
        document.getElementById('co2OffsetSub').textContent = `≈ planting ${treesEquivalent.toLocaleString('en-IN')} trees`;

        // Show results with animation
        const resultsSection = document.getElementById('calcResults');
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        resultsSection.querySelectorAll('.result-item').forEach((item, i) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, i * 80);
        });

        showToast('✅ Solar analysis complete! Scroll down for detailed results.');
    }

    // ==========================================
    // FAQ ACCORDION
    // ==========================================
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));

            // Open clicked (if it was closed)
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // BOOKING FORM
    // ==========================================
    const bookingForm = document.getElementById('bookingForm');
    const bookDateInput = document.getElementById('bookDate');

    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    bookDateInput.setAttribute('min', today);

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('bookName').value,
            phone: document.getElementById('bookPhone').value,
            email: document.getElementById('bookEmail').value,
            service: document.getElementById('bookService').value,
            date: document.getElementById('bookDate').value,
            time: document.getElementById('bookTime').value,
            address: document.getElementById('bookAddress').value,
            message: document.getElementById('bookMessage').value
        };

        // Validate phone
        if (!/^[0-9]{10}$/.test(formData.phone)) {
            showToast('Please enter a valid 10-digit phone number');
            return;
        }

        // Build WhatsApp message
        const whatsappMsg = encodeURIComponent(
            `🔧 *New Appointment Booking - Vijay Agencies*\n\n` +
            `👤 Name: ${formData.name}\n` +
            `📞 Phone: ${formData.phone}\n` +
            `📧 Email: ${formData.email || 'Not provided'}\n` +
            `🔧 Service: ${formData.service}\n` +
            `📅 Date: ${formData.date}\n` +
            `⏰ Time: ${formData.time}\n` +
            `📍 Address: ${formData.address}\n` +
            `💬 Message: ${formData.message || 'None'}`
        );

        // Open WhatsApp with the booking details
        window.open(`https://wa.me/917905434552?text=${whatsappMsg}`, '_blank');

        showToast('Booking sent! We will confirm via WhatsApp/call within 2 hours. ✅');
        bookingForm.reset();
    });

    // ==========================================
    // ENQUIRY FORM
    // ==========================================
    const enquiryForm = document.getElementById('enquiryForm');

    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('enqName').value,
            phone: document.getElementById('enqPhone').value,
            email: document.getElementById('enqEmail').value,
            subject: document.getElementById('enqSubject').value,
            message: document.getElementById('enqMessage').value
        };

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            showToast('Please enter a valid 10-digit phone number');
            return;
        }

        const whatsappMsg = encodeURIComponent(
            `📋 *Customer Enquiry - Vijay Agencies*\n\n` +
            `👤 Name: ${formData.name}\n` +
            `📞 Phone: ${formData.phone}\n` +
            `📧 Email: ${formData.email || 'Not provided'}\n` +
            `📌 Subject: ${formData.subject}\n` +
            `💬 Message: ${formData.message}`
        );

        window.open(`https://wa.me/917905434552?text=${whatsappMsg}`, '_blank');

        showToast('Enquiry submitted successfully! We will respond within 24 hours. ✅');
        enquiryForm.reset();
    });

    // ==========================================
    // TOAST NOTIFICATION
    // ==========================================
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMessage');
        toastMsg.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    // ==========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Trigger initial animations for elements already in view
    setTimeout(() => {
        animateCounters();
    }, 2000);
});
