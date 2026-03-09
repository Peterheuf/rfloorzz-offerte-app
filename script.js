/* ================================================
   R FLOORZZ — Interactive JavaScript
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Navbar Scroll Effect ──
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // ── Mobile Menu Toggle ──
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ── Smooth Scroll for Anchor Links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── Intersection Observer for AOS (Animate on Scroll) ──
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // ── Section Fade-In Observer ──
    const sections = document.querySelectorAll('.section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -80px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        sectionObserver.observe(section);
    });

    // ── Stats Counter Animation ──
    const statNumbers = document.querySelectorAll('.stat-number');

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statsObserver.observe(stat));

    function animateCounter(element) {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const numPart = text.replace(/[^0-9.]/g, '');
        const isDecimal = numPart.includes('.');
        const target = parseFloat(numPart);

        // If it's not a pure number, skip animation
        if (isNaN(target)) return;

        const duration = 1500;
        const start = performance.now();
        const suffix = text.replace(/[0-9.,+]/g, '').trim();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

            const current = target * eased;

            if (isDecimal) {
                element.textContent = current.toFixed(1) + (hasPlus ? '+' : '') + (suffix ? ' ' + suffix : '');
            } else {
                const formatted = Math.floor(current).toLocaleString('nl-NL');
                element.textContent = formatted + (hasPlus ? '+' : '') + (suffix ? ' ' + suffix : '');
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ── Hero Cards Parallax ──
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && window.innerWidth > 960) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            const mainCard = heroVisual.querySelector('.hero-card-main');
            const smallCard = heroVisual.querySelector('.hero-card-small');
            const floatingBadge = heroVisual.querySelector('.hero-floating-badge');

            if (mainCard) {
                mainCard.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
            }
            if (smallCard) {
                smallCard.style.transform = `translate(${x * -8}px, ${y * -8}px)`;
            }
            if (floatingBadge) {
                floatingBadge.style.transform = `translate(${x * 12}px, ${y * 12}px)`;
            }
        }, { passive: true });
    }

    // ── Solution Cards Tilt Effect ──
    document.querySelectorAll('.solution-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transition = 'transform 0.15s ease';
        });

        card.addEventListener('mousemove', function (e) {
            if (window.innerWidth <= 768) return;
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -3;
            const rotateY = (x - centerX) / centerX * 3;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', function () {
            this.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ── Advantage Items Stagger Animation ──
    const advantageItems = document.querySelectorAll('.advantage-item');

    const advantageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                advantageItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 120);
                });
                advantageObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    advantageItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    if (advantageItems.length > 0) {
        advantageObserver.observe(advantageItems[0].parentElement);
    }

    // ── Step Numbers Animate ──
    document.querySelectorAll('.step-number').forEach((num, i) => {
        const stepObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '0.3';
                        entry.target.style.transform = 'scale(1)';
                    }, i * 200);
                    stepObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        num.style.opacity = '0';
        num.style.transform = 'scale(0.5)';
        num.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        stepObserver.observe(num);
    });

    // ══════════════════════════════════════════
    //  CONFIGURATOR — Wizard Logic & PDF
    // ══════════════════════════════════════════

    const overlay = document.getElementById('configuratorOverlay');
    const closeBtn = document.getElementById('configuratorClose');
    const progressBar = document.getElementById('configProgressBar');
    const stepDots = document.querySelectorAll('.config-step-dot');
    const totalSteps = 4;
    let currentStep = 1;

    // ── Open / Close ──
    function openConfigurator() {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeConfigurator() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Intercept all #configurator links
    document.querySelectorAll('a[href="#configurator"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openConfigurator();
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeConfigurator);

    // Close on overlay click (not modal)
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeConfigurator();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeConfigurator();
        }
    });

    // ── Step Navigation ──
    function goToStep(step) {
        currentStep = step;

        // Toggle step visibility
        document.querySelectorAll('.config-step').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`configStep${step}`);
        if (target) target.classList.add('active');

        // Update progress bar
        const pct = (step / totalSteps) * 100;
        progressBar.style.setProperty('--progress', `${pct}%`);
        progressBar.setAttribute('style', '');
        // Use ::after width directly
        document.documentElement.style.setProperty('--config-progress', `${pct}%`);

        // Update dots
        stepDots.forEach(dot => {
            const dotStep = parseInt(dot.dataset.step);
            dot.classList.remove('active', 'done');
            if (dotStep === step) dot.classList.add('active');
            else if (dotStep < step) dot.classList.add('done');
        });

        // Update progress bar width via inline style on the pseudo element container
        progressBar.style.cssText = '';
        const barAfterStyle = document.createElement('style');
        barAfterStyle.id = 'configProgressDynamic';
        const existing = document.getElementById('configProgressDynamic');
        if (existing) existing.remove();
        barAfterStyle.textContent = `
            .config-progress-bar::after { width: ${pct}% !important; }
        `;
        document.head.appendChild(barAfterStyle);

        // If step 4, populate summary
        if (step === 4) populateSummary();

        // Scroll modal to top
        document.querySelector('.configurator-modal').scrollTop = 0;
    }

    // Back buttons
    document.querySelectorAll('.config-back').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = parseInt(btn.dataset.back);
            goToStep(target);
        });
    });

    // ── Step 1: Floor Type Selection ──
    const floorCards = document.querySelectorAll('.config-floor-card');
    const step1Next = document.getElementById('step1Next');

    floorCards.forEach(card => {
        card.addEventListener('click', () => {
            floorCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            card.querySelector('input[type="radio"]').checked = true;
            step1Next.disabled = false;
        });
    });

    step1Next.addEventListener('click', () => {
        if (document.querySelector('input[name="floorType"]:checked')) {
            goToStep(2);
        }
    });

    // ── Step 2: Area & Details ──
    const step2Next = document.getElementById('step2Next');
    const areaInput = document.getElementById('configArea');
    const roomsInput = document.getElementById('configRooms');

    function validateStep2() {
        const area = parseFloat(areaInput.value);
        const rooms = parseInt(roomsInput.value);
        step2Next.disabled = !(area >= 10 && rooms >= 1);
    }

    areaInput.addEventListener('input', validateStep2);
    roomsInput.addEventListener('input', validateStep2);

    step2Next.addEventListener('click', () => {
        if (!step2Next.disabled) goToStep(3);
    });

    // ── Step 3: Contact Details ──
    const step3Next = document.getElementById('step3Next');
    const firstNameInput = document.getElementById('configFirstName');
    const lastNameInput = document.getElementById('configLastName');
    const emailInput = document.getElementById('configEmail');
    const phoneInput = document.getElementById('configPhone');

    function validateStep3() {
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const valid = firstName && lastName && emailRegex.test(email) && phone.length >= 8;

        step3Next.disabled = !valid;

        // Clear error states on input
        [firstNameInput, lastNameInput, emailInput, phoneInput].forEach(input => {
            input.classList.remove('error');
        });
    }

    [firstNameInput, lastNameInput, emailInput, phoneInput].forEach(input => {
        input.addEventListener('input', validateStep3);
    });

    step3Next.addEventListener('click', () => {
        // Validate required fields with visual feedback
        let valid = true;

        if (!firstNameInput.value.trim()) { firstNameInput.classList.add('error'); valid = false; }
        if (!lastNameInput.value.trim()) { lastNameInput.classList.add('error'); valid = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) { emailInput.classList.add('error'); valid = false; }
        if (phoneInput.value.trim().length < 8) { phoneInput.classList.add('error'); valid = false; }

        if (valid) goToStep(4);
    });

    // ── Step 4: Summary & PDF ──
    const floorLabels = {
        hout: 'Houten ondervloer',
        beton: 'Betonnen ondervloer',
        zandcement: 'Zand/cement dekvloer',
        droogbouw: 'Droogbouw'
    };

    const buildYearLabels = {
        'voor-1970': 'Vóór 1970',
        '1970-1990': '1970 – 1990',
        '1990-2010': '1990 – 2010',
        'na-2010': 'Na 2010'
    };

    const situationLabels = {
        'nieuwbouw': 'Nieuwbouw',
        'renovatie': 'Renovatie',
        'verbouwing': 'Verbouwing'
    };

    // ── Pricing Data ──
    const floorPrices = {
        hout: 49.50,
        beton: 39.00,
        zandcement: 35.00,
        droogbouw: 55.00
    };

    const extraCosts = {
        thermostat: 189.00,
        installationBase: 250.00, // Basis installatiekosten
        installationPerM2: 12.50  // Installatie per m2
    };

    function getConfigData() {
        const floorType = document.querySelector('input[name="floorType"]:checked')?.value || '';
        const area = parseFloat(document.getElementById('configArea').value) || 0;
        const rooms = parseInt(document.getElementById('configRooms').value) || 0;

        // Calculate costs
        const m2Price = floorPrices[floorType] || 0;
        const materialsCost = area * m2Price;
        const installationCost = extraCosts.installationBase + (area * extraCosts.installationPerM2);
        const subtotal = materialsCost + installationCost + extraCosts.thermostat;
        const vat = subtotal * 0.21;
        const total = subtotal + vat;

        return {
            floorType,
            floorLabel: floorLabels[floorType] || '—',
            area,
            rooms,
            buildYear: document.getElementById('configBuildYear').value,
            buildYearLabel: buildYearLabels[document.getElementById('configBuildYear').value] || '',
            situation: document.getElementById('configSituation').value,
            situationLabel: situationLabels[document.getElementById('configSituation').value] || '',
            notes: document.getElementById('configNotes').value.trim(),
            firstName: document.getElementById('configFirstName').value.trim(),
            lastName: document.getElementById('configLastName').value.trim(),
            email: document.getElementById('configEmail').value.trim(),
            phone: document.getElementById('configPhone').value.trim(),
            address: document.getElementById('configAddress').value.trim(),
            postcode: document.getElementById('configPostcode').value.trim(),
            city: document.getElementById('configCity').value.trim(),
            // Pricing
            m2Price,
            materialsCost,
            installationCost,
            thermostatCost: extraCosts.thermostat,
            subtotal,
            vat,
            total
        };
    }

    function formatCurrency(amount) {
        return '€ ' + amount.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function populateSummary() {
        const d = getConfigData();

        document.getElementById('summaryFloor').textContent = d.floorLabel;
        document.getElementById('summaryArea').textContent = d.area + ' m²';
        document.getElementById('summaryRooms').textContent = d.rooms;
        document.getElementById('summaryName').textContent = d.firstName + ' ' + d.lastName;
        document.getElementById('summaryEmail').textContent = d.email;
        document.getElementById('summaryPhone').textContent = d.phone;

        // Optional rows
        const byRow = document.getElementById('summaryBuildYearRow');
        if (d.buildYearLabel) {
            byRow.style.display = '';
            document.getElementById('summaryBuildYear').textContent = d.buildYearLabel;
        } else {
            byRow.style.display = 'none';
        }

        const sitRow = document.getElementById('summarySituationRow');
        if (d.situationLabel) {
            sitRow.style.display = '';
            document.getElementById('summarySituation').textContent = d.situationLabel;
        } else {
            sitRow.style.display = 'none';
        }

        const addressParts = [d.address, d.postcode, d.city].filter(Boolean);
        const addrRow = document.getElementById('summaryAddressRow');
        if (addressParts.length > 0) {
            addrRow.style.display = '';
            document.getElementById('summaryAddress').textContent = addressParts.join(', ');
        } else {
            addrRow.style.display = 'none';
        }

        const notesSection = document.getElementById('summaryNotesSection');
        if (d.notes) {
            notesSection.style.display = '';
            document.getElementById('summaryNotes').textContent = d.notes;
        } else {
            notesSection.style.display = 'none';
        }
    }

    // ── Helper: Load Image as Base64 ──
    function getImgFromUrl(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                resolve({
                    dataUrl: canvas.toDataURL('image/png'),
                    ratio: img.height / img.width
                });
            };
            img.onerror = () => resolve(null);
            img.src = url;
        });
    }

    // ── Helper: SVG Logo to Base64 ──
    function getSvgLogoBase64() {
        return new Promise((resolve) => {
            try {
                const svg = document.querySelector('.nav-logo svg');
                if (!svg) return resolve(null);
                const clone = svg.cloneNode(true);
                clone.querySelectorAll('.logo-white').forEach(el => el.setAttribute('fill', '#1e1e1c'));
                clone.querySelectorAll('.logo-accent').forEach(el => el.setAttribute('fill', '#95c11f'));
                const xml = new XMLSerializer().serializeToString(clone);
                const svg64 = btoa(unescape(encodeURIComponent(xml)));
                const image64 = 'data:image/svg+xml;base64,' + svg64;

                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width * 4;
                    canvas.height = img.height * 4;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve({
                        dataUrl: canvas.toDataURL('image/png'),
                        ratio: img.height / img.width
                    });
                };
                img.onerror = () => resolve(null);
                img.src = image64;
            } catch (e) {
                console.warn('SVG render failed', e);
                resolve(null);
            }
        });
    }

    // ── PDF Generation ──
    document.getElementById('downloadPDF').addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        const orgHTML = btn.innerHTML;
        btn.innerHTML = 'Genereren... <span style="display:inline-block; animation:spin 1s linear infinite;">⏳</span>';
        btn.disabled = true;

        if (!document.getElementById('spinStyle')) {
            const style = document.createElement('style');
            style.id = 'spinStyle';
            style.textContent = '@keyframes spin { 100% { transform: rotate(360deg); } }';
            document.head.appendChild(style);
        }

        try {
            const d = getConfigData();
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF('p', 'mm', 'a4');

            const logoObj = await getSvgLogoBase64();
            const heroObj = await getImgFromUrl('hero.png');
            const teamObj = await getImgFromUrl('team.png');
            const founderObj = await getImgFromUrl('https://i.pravatar.cc/150?img=11');

            const pageW = 210;
            const pageH = 297;
            const margin = 20;
            const contentW = pageW - margin * 2;
            const green = [149, 193, 31];
            const dark = [30, 30, 28];
            const gray = [117, 117, 117];
            const lightBg = [248, 248, 248];
            const refNr = 'RFL-' + Date.now().toString(36).toUpperCase().slice(-5);
            const today = new Date();
            const dateStr = today.toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: 'numeric' });
            const validUntil = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: 'numeric' });

            let y = margin;

            // ── Header Bar ──
            doc.setFillColor(...green);
            doc.rect(0, 0, pageW, 8, 'F');

            y = 18;

            if (logoObj) {
                const logoH = 12;
                const logoW = logoH / logoObj.ratio;
                doc.addImage(logoObj.dataUrl, 'PNG', margin, y, logoW, logoH, undefined, 'FAST');
                y += 4;
            } else {
                // Logo text & Tagline fallback
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(24);
                doc.setTextColor(...dark);
                doc.text('R FLOORZZ', margin, y + 6);
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9);
                doc.setTextColor(...gray);
                doc.text('Vloerverwarming specialist | Barneveld', margin, y + 12);
                y += 4;
            }

            // Reference & Date Box in top right
            doc.setFillColor(...lightBg);
            doc.roundedRect(pageW - margin - 65, margin, 65, 24, 2, 2, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(...green);
            doc.text('OFFERTE', pageW - margin - 5, y - 1, { align: 'right' });
            doc.setFontSize(8);
            doc.setTextColor(...dark);
            doc.text(`Kenmerk: ${refNr}`, pageW - margin - 5, y + 5, { align: 'right' });
            doc.text(`Datum: ${dateStr}`, pageW - margin - 5, y + 9, { align: 'right' });
            doc.text(`Geldig tot: ${validUntil}`, pageW - margin - 5, y + 13, { align: 'right' });

            y += 24;

            // Divider
            doc.setDrawColor(220, 220, 220);
            doc.setLineWidth(0.5);
            doc.line(margin, y, pageW - margin, y);
            y += 12;

            // ── Addresses ──
            const colW = contentW / 2;

            // R Floorzz Address
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(9);
            doc.setTextColor(...dark);
            doc.text('Afzender', margin, y);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...gray);
            doc.text('R Floorzz\nAnthonie Fokkerstraat 87\n3772 MP Barneveld\nT: 0342 760 200\nE: contact@rfloorzz.nl', margin, y + 6);

            // Customer Address
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...dark);
            doc.text('Aan', margin + colW + 10, y);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...gray);

            let customerAddress = `${d.firstName} ${d.lastName}\n`;
            if (d.address) customerAddress += `${d.address}\n`;
            if (d.postcode || d.city) customerAddress += `${d.postcode} ${d.city}\n`;
            customerAddress += `\n${d.email}\n${d.phone}`;
            doc.text(customerAddress, margin + colW + 10, y + 6);

            y += 35;

            // ── Persoonlijke Introductie ──
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(...dark);
            doc.text(`Beste ${d.firstName},`, margin, y);

            y += 8;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...gray);

            const introText = "Ik ben Peter, oprichter van R Floorzz. Wat fantastisch dat u de stap wilt zetten naar écht wooncomfort. Want zeg nou zelf: er is niets aangenamer dan op blote voeten door een perfect verwarmd huis lopen.\n\nOmdat geen enkel huis (en geen enkele vloer) hetzelfde is, heb ik op basis van uw wensen en de gegevens van uw woning deze persoonlijke berekening samengesteld. Zoals u van ons mag verwachten: geen verrassingen achteraf, maar een eerlijk, transparant en compleet voorstel.\n\nKijkt u gerust even mee naar de details. En mocht u vragen hebben, dan ben ik of een van mijn collega's slechts één telefoontje verwijderd.";

            const introLines = doc.splitTextToSize(introText, contentW - 35);
            doc.text(introLines, margin, y);

            if (founderObj) {
                const imgH = 25 * founderObj.ratio;
                doc.addImage(founderObj.dataUrl, 'PNG', pageW - margin - 25, y, 25, imgH, undefined, 'FAST');
                doc.setDrawColor(...green);
                doc.setLineWidth(0.5);
                doc.rect(pageW - margin - 25, y, 25, imgH);
            }

            y += introLines.length * 4.5 + 8;

            doc.setFont('times', 'italic');
            doc.setFontSize(24);
            doc.setTextColor(...dark);
            doc.text("Peter", margin, y);

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(8);
            doc.setTextColor(...green);
            doc.text("OPRICHTER R FLOORZZ", margin, y + 5);

            y += 18;
            doc.setDrawColor(220, 220, 220);
            doc.line(margin, y, pageW - margin, y);
            y += 8;

            // ── Project Details Box ──
            doc.setFillColor(...lightBg);
            doc.roundedRect(margin, y, contentW, 10, 2, 2, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(9);
            doc.setTextColor(...dark);
            doc.text('Projectdetails:', margin + 4, y + 6.5);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...gray);
            let projOverview = `${d.area}m² op ${d.floorLabel.toLowerCase()} in ${d.rooms} kamer(s)`;
            if (d.situationLabel) projOverview += ` (${d.situationLabel.toLowerCase()})`;
            doc.text(projOverview, margin + 35, y + 6.5);

            y += 18;

            // ── Pricing Table ──
            // Table Header
            doc.setFillColor(...dark);
            doc.rect(margin, y, contentW, 8, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(9);
            doc.setTextColor(255, 255, 255);
            doc.text('Omschrijving', margin + 4, y + 5.5);
            doc.text('Aantal', margin + 110, y + 5.5, { align: 'right' });
            doc.text('Stukprijs', margin + 140, y + 5.5, { align: 'right' });
            doc.text('Omschrijving', margin + 4, y + 5.5);
            doc.text('Totaal', pageW - margin - 4, y + 5.5, { align: 'right' });

            y += 8;

            // Table Rows
            function drawTableRow(desc, subtext, qty, price, total, isEven) {
                if (isEven) {
                    doc.setFillColor(250, 250, 250);
                    doc.rect(margin, y, contentW, 12, 'F');
                }
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(...dark);
                doc.text(desc, margin + 4, y + 5);

                doc.setFont('helvetica', 'normal');
                doc.setFontSize(8);
                doc.setTextColor(...gray);
                doc.text(subtext, margin + 4, y + 10);

                doc.setFontSize(9);
                doc.setTextColor(...dark);
                doc.text(qty, margin + 110, y + 7, { align: 'right' });
                doc.text(price, margin + 140, y + 7, { align: 'right' });
                doc.text(total, pageW - margin - 4, y + 7, { align: 'right' });
                y += 12;
                doc.setDrawColor(240, 240, 240);
                doc.line(margin, y, pageW - margin, y);
            }

            let isEvenRow = false;

            // 1. Materials
            drawTableRow(
                `R Floorzz Systeem (${d.floorLabel})`,
                'Compleet systeem incl. freeswerk/platen, buizen en verdeler',
                `${d.area} m²`,
                formatCurrency(d.m2Price),
                formatCurrency(d.materialsCost),
                isEvenRow
            );
            isEvenRow = !isEvenRow;

            // 2. Installation
            drawTableRow(
                'Professionele Installatie',
                'Aansluiten verdeler, monteren vloerverwarming en afpersen',
                `Standaard`,
                '—',
                formatCurrency(d.installationCost),
                isEvenRow
            );
            isEvenRow = !isEvenRow;

            // 3. Thermostat
            drawTableRow(
                'Slimme Thermostaat',
                'Vooraf ingeregeld en geïnstalleerd',
                '1 st',
                formatCurrency(d.thermostatCost),
                formatCurrency(d.thermostatCost),
                isEvenRow
            );

            y += 8;

            // ── Totals ──
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor(...gray);
            doc.text('Subtotaal excl. BTW', margin + 140, y, { align: 'right' });
            doc.setTextColor(...dark);
            doc.text(formatCurrency(d.subtotal), pageW - margin - 4, y, { align: 'right' });

            y += 6;
            doc.setTextColor(...gray);
            doc.text('BTW (21%)', margin + 140, y, { align: 'right' });
            doc.setTextColor(...dark);
            doc.text(formatCurrency(d.vat), pageW - margin - 4, y, { align: 'right' });

            y += 6;
            doc.setDrawColor(0, 0, 0);
            doc.setLineWidth(0.5);
            doc.line(margin + 100, y - 4, pageW - margin, y - 4);

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(11);
            doc.setTextColor(...green);
            doc.text('Totaal incl. BTW', margin + 140, y + 2, { align: 'right' });
            doc.text(formatCurrency(d.total), pageW - margin - 4, y + 2, { align: 'right' });

            y += 18;

            // ── Notes (if any) ──
            if (d.notes) {
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(10);
                doc.setTextColor(...dark);
                doc.text('Uw opmerkingen', margin, y);
                y += 5;
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(9);
                doc.setTextColor(...gray);
                const splitNotes = doc.splitTextToSize(`"${d.notes}"`, contentW);
                doc.text(splitNotes, margin, y);
                y += splitNotes.length * 5 + 5;
            }

            // ── Next Steps / CTA ──
            y = Math.max(y + 10, pageH - 70); // Push to bottom or after content

            doc.setFillColor(...green);
            doc.roundedRect(margin, y, contentW, 26, 2, 2, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(11);
            doc.setTextColor(255, 255, 255);
            doc.text('Wat is de volgende stap?', margin + 8, y + 9);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            const ctaText = 'Binnen 24 uur neemt een van onze specialisten contact met u op om uw aanvraag te bespreken. Wilt u sneller schakelen? Bel ons dan direct op 0342 760 200.';
            doc.text(doc.splitTextToSize(ctaText, contentW - 16), margin + 8, y + 16);

            // ── Helper Footer Function ──
            function addFooter(pageNum) {
                doc.setDrawColor(220, 220, 220);
                doc.setLineWidth(0.5);
                doc.line(margin, pageH - 25, pageW - margin, pageH - 25);

                doc.setFont('helvetica', 'normal');
                doc.setFontSize(8);
                doc.setTextColor(...gray);
                doc.text('R Floorzz B.V.  ·  KVK: 12345678  ·  IBAN: NL99 RABO 0123 4567 89', margin, pageH - 18);
                if (pageNum === 1) {
                    doc.text('De kleine lettertjes: Deze offerte is 14 dagen geldig en onderhevig aan onze algemene voorwaarden.', margin, pageH - 14);
                }
                doc.text(`Pagina ${pageNum}`, pageW - margin, pageH - 18, { align: 'right' });

                // Bottom green bar
                doc.setFillColor(...green);
                doc.rect(0, pageH - 8, pageW, 8, 'F');
            }

            addFooter(1);

            // ════════════════════════════════════════
            // ── PAGE 2: Product & Voordelen ──
            // ════════════════════════════════════════
            doc.addPage();

            // Header
            doc.setFillColor(...green);
            doc.rect(0, 0, pageW, 8, 'F');

            y = 20;
            if (heroObj) {
                const imgH = contentW * heroObj.ratio;
                doc.addImage(heroObj.dataUrl, 'PNG', margin, y, contentW, imgH, undefined, 'FAST');
                y += imgH + 10;
            } else {
                y = 30;
            }

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(20);
            doc.setTextColor(...dark);
            doc.text('Jouw Systeem & Voordelen', margin, y);
            y += 12;

            // Vloertype Voordelen
            const floorDescriptions = {
                hout: "Ons systeem voor houten ondervloeren is uniek. We werken met speciaal ontwikkelde platen die over uw bestaande houten vloer worden gelegd. Dit zorgt voor een minimale opbouwhoogte (vanaf 15mm) en razendsnelle installatie zonder de huidige houten structuur te verzwakken. Het resultaat is een perfecte warmtespreiding door de hele ruimte.",
                beton: "Bij betonnen ondervloeren frezen wij de sleuven direct in de bestaande dekvloer. Dit is een efficiënte methode waarbij de vloer niet verhoogd hoeft te worden en deuren niet ingekort hoeven te worden. Omdat de buizen vlak onder het oppervlak liggen, is de opwarmtijd zeer kort en geniet u snel van comfort.",
                zandcement: "Wij frezen de sleuven direct in uw zand/cement dekvloer met onze geavanceerde, stofafzuigende machines. Hierdoor blijft de overlast tot een absoluut minimum beperkt. Na het infrezen en monteren van de buizen kunt u vrijwel direct uw nieuwe droomvloer laten leggen.",
                droogbouw: "Ons droogbouwsysteem is de perfecte oplossing wanneer infrezen niet kan, of wanneer gewichtsbesparing cruciaal is (zoals bij appartementen). Dit systeem gebruikt hoogwaardige isolatieplaten met aluminium warmtegeleiders, wat garant staat voor een extreem snelle warmteafgifte."
            };

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(...green);
            doc.text(`Gekozen: ${d.floorLabel}`, margin, y);
            y += 8;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...dark);
            const descText = floorDescriptions[d.floorType] || "R Floorzz biedt voor elke situatie een passend, state-of-the-art vloerverwarmingssysteem.";
            const splitDesc = doc.splitTextToSize(descText, contentW);
            doc.text(splitDesc, margin, y);
            y += splitDesc.length * 5 + 10;

            // Thermostaat Voordelen
            doc.setFillColor(...lightBg);
            doc.roundedRect(margin, y, contentW, 45, 3, 3, 'F');

            y += 10;
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(12);
            doc.setTextColor(...dark);
            doc.text('Slimme Thermostaat Inbegrepen', margin + 8, y);
            y += 8;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9.5);
            doc.setTextColor(...gray);
            const thermText = "Bij deze offerte is een moderne, slimme thermostaat inbegrepen. \n\n• Bedien uw verwarming eenvoudig via de app, waar u ook bent.\n• Bespaar tot wel 20% extra op uw stookkosten door slimme routines.\n• Volledig voorgeïnstalleerd en ingeregeld door onze monteurs.";
            doc.text(thermText, margin + 8, y);

            addFooter(2);

            // ════════════════════════════════════════
            // ── PAGE 3: Bedrijfspresentatie ──
            // ════════════════════════════════════════
            doc.addPage();

            // Header
            doc.setFillColor(...green);
            doc.rect(0, 0, pageW, 8, 'F');

            y = 20;
            if (teamObj) {
                const imgH = contentW * teamObj.ratio;
                doc.addImage(teamObj.dataUrl, 'PNG', margin, y, contentW, imgH, undefined, 'FAST');
                y += imgH + 10;
            } else {
                y = 30;
            }

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(20);
            doc.setTextColor(...dark);
            doc.text('Waarom kiezen voor R Floorzz?', margin, y);
            y += 12;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...gray);
            const introComp = "R Floorzz is dé vloerverwarmingspecialist van Nederland. Met onze passie voor warmte, innovatie en vakmanschap transformeren wij dagelijks tientallen woningen naar comfortabele, duurzame leefruimtes. Wij ontzorgen u van A tot Z.";
            doc.text(doc.splitTextToSize(introComp, contentW), margin, y);
            y += 25;

            // USPs Grid (2x2)
            const usps = [
                { title: "Binnen 1 dag gelegd", text: "Schone, snelle installatie zonder onnodig hak- of breekwerk in uw woning." },
                { title: "Tot 15% Energiebesparing", text: "Onze optimaliserende systemen verwarmen efficiënter, goed voor de portemonnee." },
                { title: "50 Jaar Garantie", text: "Topkwaliteit materialen, daarom krijgt u 50 jaar garantie op de buizen." },
                { title: "Alles in één hand", text: "Advisering, montage en service. Korte lijnen en heldere communicatie." }
            ];

            const colWidth = (contentW - 10) / 2;
            let p3y = y;

            for (let i = 0; i < usps.length; i++) {
                const isLeft = i % 2 === 0;
                const xOffset = isLeft ? margin : margin + colWidth + 10;

                if (i > 0 && isLeft) p3y += 35; // New row

                // Icon background / indicator
                doc.setFillColor(...green);
                doc.roundedRect(xOffset, p3y, 6, 6, 1, 1, 'F');

                doc.setFont('helvetica', 'bold');
                doc.setFontSize(11);
                doc.setTextColor(...dark);
                doc.text(usps[i].title, xOffset + 10, p3y + 4.5);

                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9);
                doc.setTextColor(...gray);
                doc.text(doc.splitTextToSize(usps[i].text, colWidth - 10), xOffset, p3y + 12);
            }

            p3y += 45;

            // Contact info box
            doc.setFillColor(...lightBg);
            doc.roundedRect(margin, p3y, contentW, 35, 3, 3, 'F');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(12);
            doc.setTextColor(...dark);
            doc.text('Vragen over deze offerte?', margin + 8, p3y + 10);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.setTextColor(...gray);
            doc.text('Onze adviseurs staan voor u klaar om alle vragen te beantwoorden.', margin + 8, p3y + 18);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...green);
            doc.text('T: 0342 760 200  |  E: contact@rfloorzz.nl', margin + 8, p3y + 26);


            addFooter(3);

            // ── Save ──
            doc.save(`Offerte-R-Floorzz-${refNr}.pdf`);

        } catch (err) {
            console.error(err);
            alert('Er is een fout opgetreden bij het genereren.');
        } finally {
            btn.innerHTML = orgHTML;
            btn.disabled = false;
        }
    });

});
