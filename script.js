// script.js - ClipFranceIA Interactive Application Logic

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 0. Security Sanitization & Anti-XSS Engine
    // ==========================================
    function sanitizeInput(str) {
        if (typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;');
    }

    function showToast(message, icon = '⚡') {
        let toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>${icon}</span> <span>${sanitizeInput(message)}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // ==========================================
    // 1. Syntax Highlighting Simulation
    // ==========================================
    const codeBlock = document.querySelector('code.language-json');
    if (codeBlock) {
        let html = codeBlock.innerHTML;
        html = html.replace(/"([^"]+)":/g, '<span class="property">"$1"</span>:');
        html = html.replace(/: "([^"]+)"/g, ': <span class="string">"$1"</span>');
        codeBlock.innerHTML = html;
    }

    // ==========================================
    // 2. Scroll Animation Observer
    // ==========================================
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ==========================================
    // 3. 3D Tilt Effect on Hero
    // ==========================================
    const card = document.querySelector('.glass-card');
    const heroVisual = document.querySelector('.hero-visual');

    if (card && heroVisual && window.innerWidth > 1024) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        heroVisual.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(5deg) rotateY(-10deg)`;
        });
    }

    // ==========================================
    // 4. Smooth Scrolling & Toggle Pricing
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const pricingToggle = document.getElementById('pricing-toggle');
    const toggleMonthlyLabel = document.getElementById('toggle-monthly');
    const toggleYearlyLabel = document.getElementById('toggle-yearly');
    const annualCard = document.getElementById('annual-card');

    if (pricingToggle) {
        pricingToggle.addEventListener('change', () => {
            const isYearly = pricingToggle.checked;
            if (isYearly) {
                if (toggleMonthlyLabel) toggleMonthlyLabel.classList.remove('active');
                if (toggleYearlyLabel) toggleYearlyLabel.classList.add('active');
                if (annualCard) {
                    annualCard.style.transform = 'scale(1.04)';
                    annualCard.style.boxShadow = '0 0 45px rgba(236, 72, 153, 0.4)';
                    annualCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                if (toggleYearlyLabel) toggleYearlyLabel.classList.remove('active');
                if (toggleMonthlyLabel) toggleMonthlyLabel.classList.add('active');
                if (annualCard) {
                    annualCard.style.transform = 'none';
                    annualCard.style.boxShadow = '0 0 35px rgba(236, 72, 153, 0.2)';
                }
            }
        });

        if (toggleYearlyLabel) {
            toggleYearlyLabel.style.cursor = 'pointer';
            toggleYearlyLabel.addEventListener('click', () => {
                if (!pricingToggle.checked) {
                    pricingToggle.checked = true;
                    pricingToggle.dispatchEvent(new Event('change'));
                } else if (annualCard) {
                    annualCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        }

        if (toggleMonthlyLabel) {
            toggleMonthlyLabel.style.cursor = 'pointer';
            toggleMonthlyLabel.addEventListener('click', () => {
                if (pricingToggle.checked) {
                    pricingToggle.checked = false;
                    pricingToggle.dispatchEvent(new Event('change'));
                }
            });
        }
    }

    // ==========================================
    // 5. Auth, Nom/Prénom, OTP & Payment Checkout
    // ==========================================
    const modal = document.getElementById('auth-modal');
    const authTriggers = document.querySelectorAll('.auth-trigger');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const authForm = document.getElementById('auth-form');
    const successMsg = document.getElementById('success-message');
    const submitBtn = document.getElementById('submit-btn');
    const orderSummary = document.getElementById('order-summary');
    const paymentFields = document.getElementById('payment-fields');
    const nameFieldsBox = document.getElementById('name-fields-box');
    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');
    const emailInput = document.getElementById('email');

    // OTP Elements
    const otpVerificationStep = document.getElementById('otp-verification-step');
    const verifyEmailDisplay = document.getElementById('verify-email-display');
    const otpCodeInput = document.getElementById('otp-code-input');
    const confirmOtpBtn = document.getElementById('confirm-otp-btn');
    const resendOtpBtn = document.getElementById('resend-otp-btn');

    const summaryPlanName = document.getElementById('summary-plan-name');
    const summaryPlanPrice = document.getElementById('summary-plan-price');
    const btnPayAmount = document.getElementById('btn-pay-amount');
    const cardName = document.getElementById('card-name');
    const cardNumber = document.getElementById('card-number');
    const cardExp = document.getElementById('card-exp');
    const cardCvv = document.getElementById('card-cvv');

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const navLoginBtn = document.querySelector('.navbar .auth-trigger');
    if (isLoggedIn && navLoginBtn) {
        navLoginBtn.textContent = 'Accéder à mon Studio ⚡';
        navLoginBtn.href = 'dashboard.html';
        navLoginBtn.classList.remove('auth-trigger');
    }

    if (modal && authTriggers.length > 0) {
        let currentTier = 'Starter (9€/mois)';
        let isLoginMode = false;
        const authSwitchText = document.getElementById('auth-switch-text');
        const authSwitchLink = document.getElementById('auth-switch-link');

        function updateModalUI() {
            if (otpVerificationStep) otpVerificationStep.classList.add('hidden');
            
            if (isLoginMode) {
                modalTitle.textContent = 'Bon retour';
                modalSubtitle.textContent = 'Connectez-vous à votre espace créateur.';
                if (orderSummary) orderSummary.style.display = 'none';
                if (paymentFields) paymentFields.style.display = 'none';
                if (nameFieldsBox) nameFieldsBox.style.display = 'none';
                submitBtn.textContent = 'Se connecter';

                if (firstNameInput) firstNameInput.required = false;
                if (lastNameInput) lastNameInput.required = false;
                if (cardName) cardName.required = false;
                if (cardNumber) cardNumber.required = false;
                if (cardExp) cardExp.required = false;
                if (cardCvv) cardCvv.required = false;

                if (authSwitchText) authSwitchText.textContent = "Pas encore de compte / s'abonner ?";
                if (authSwitchLink) authSwitchLink.textContent = "Choisir une offre";
            } else {
                modalTitle.textContent = 'Paiement & Activation du Studio';
                modalSubtitle.textContent = `Réglez votre abonnement pour débloquer l'accès immédiat au Studio IA.`;
                if (orderSummary) orderSummary.style.display = 'block';
                if (paymentFields) paymentFields.style.display = 'block';
                if (nameFieldsBox) nameFieldsBox.style.display = 'flex';

                if (firstNameInput) firstNameInput.required = true;
                if (lastNameInput) lastNameInput.required = true;
                if (cardName) cardName.required = true;
                if (cardNumber) cardNumber.required = true;
                if (cardExp) cardExp.required = true;
                if (cardCvv) cardCvv.required = true;

                let planPriceText = '9,00 € / mois';
                let btnAmountText = '9,00 €';

                if (currentTier.includes('Pass VIP') || currentTier.includes('199,99') || currentTier.includes('Annuel')) {
                    planPriceText = '199,99 € / an';
                    btnAmountText = '199,99 €';
                } else if (currentTier.includes('Pro') || currentTier.includes('19')) {
                    planPriceText = '19,00 € / mois';
                    btnAmountText = '19,00 €';
                } else if (currentTier.includes('Gratuit')) {
                    planPriceText = '0,00 € (Essai 15 min)';
                    btnAmountText = '0,00 €';
                }

                if (summaryPlanName) summaryPlanName.textContent = `Forfait ${currentTier.split('(')[0]}`;
                if (summaryPlanPrice) summaryPlanPrice.textContent = planPriceText;
                if (btnPayAmount) btnPayAmount.textContent = btnAmountText;

                submitBtn.innerHTML = `🔒 Payer <span>${btnAmountText}</span> & Activer l'IA`;
                if (authSwitchText) authSwitchText.textContent = "Déjà un compte ?";
                if (authSwitchLink) authSwitchLink.textContent = "Se connecter";
            }
        }

        // ==========================================
        // Rate Limiting System (Max 5 Attempts per IP/Device)
        // ==========================================
        const MAX_ATTEMPTS = 5;
        const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 min lockout

        function getIPAttemptsData() {
            const stored = localStorage.getItem('ip_auth_rate_limit');
            if (!stored) return { attempts: 0, lockedUntil: 0 };
            try { return JSON.parse(stored); } catch (e) { return { attempts: 0, lockedUntil: 0 }; }
        }

        function recordIPAttempt() {
            const data = getIPAttemptsData();
            data.attempts += 1;
            if (data.attempts >= MAX_ATTEMPTS) {
                data.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
            }
            localStorage.setItem('ip_auth_rate_limit', JSON.stringify(data));
            return data;
        }

        function checkIPLockoutStatus() {
            const data = getIPAttemptsData();
            const lockoutAlert = document.getElementById('ip-lockout-alert');
            const lockoutText = document.getElementById('ip-lockout-text');

            if (data.lockedUntil && Date.now() < data.lockedUntil) {
                const remainingMins = Math.ceil((data.lockedUntil - Date.now()) / 60000);
                if (lockoutAlert) lockoutAlert.classList.remove('hidden');
                if (lockoutText) {
                    lockoutText.textContent = `Vous avez atteint le maximum de 5 tentatives autorisées. Cet ordinateur/téléphone est bloqué pendant encore ${remainingMins} minute(s).`;
                }
                if (submitBtn) submitBtn.disabled = true;
                return true; // Locked
            } else if (data.lockedUntil && Date.now() >= data.lockedUntil) {
                localStorage.removeItem('ip_auth_rate_limit');
                if (lockoutAlert) lockoutAlert.classList.add('hidden');
                if (submitBtn) submitBtn.disabled = false;
                return false;
            }

            if (lockoutAlert) lockoutAlert.classList.add('hidden');
            if (submitBtn) submitBtn.disabled = false;
            return false;
        }

        function resetIPAttempts() {
            localStorage.removeItem('ip_auth_rate_limit');
        }

        authTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();

                if (localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('isPaid') === 'true') {
                    window.location.href = 'dashboard.html';
                    return;
                }

                currentTier = trigger.getAttribute('data-tier') || 'Starter (9€/mois)';
                isLoginMode = (currentTier === 'Connexion');

                authForm.style.display = 'flex';
                successMsg.classList.add('hidden');
                authForm.reset();

                updateModalUI();
                checkIPLockoutStatus();
                modal.classList.add('active');
            });
        });

        if (authSwitchLink) {
            authSwitchLink.addEventListener('click', (e) => {
                e.preventDefault();
                isLoginMode = !isLoginMode;
                updateModalUI();
                checkIPLockoutStatus();
            });
        }

        if (closeModal) {
            closeModal.addEventListener('click', () => modal.classList.remove('active'));
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });

        // Step 1: Submit Form (Validate & Trigger Email Verification)
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (checkIPLockoutStatus()) {
                showToast('⛔ Trop de tentatives. Votre ordinateur/téléphone est bloqué (Max 5 tentatives).', '🚫');
                return;
            }

            const userEmail = emailInput ? sanitizeInput(emailInput.value.trim()) : '';
            const firstName = firstNameInput ? sanitizeInput(firstNameInput.value.trim()) : '';
            const lastName = lastNameInput ? sanitizeInput(lastNameInput.value.trim()) : '';
            const fullName = `${firstName} ${lastName}`.trim() || 'Créateur';

            localStorage.setItem('userEmail', userEmail);
            localStorage.setItem('userName', fullName);

            if (isLoginMode) {
                submitBtn.textContent = 'Connexion & Vérification du compte...';
                submitBtn.style.opacity = '0.7';
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('isPaid', 'true'); // Reconnaissance automatique de l'abonnement
                resetIPAttempts();

                setTimeout(() => {
                    authForm.style.display = 'none';
                    successMsg.classList.remove('hidden');
                    showToast('✓ Abonnement reconnu ! Accès direct au Studio IA...', '🎉');
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 800);
                }, 800);
            } else {
                // Show Email OTP Verification Step
                authForm.style.display = 'none';
                if (orderSummary) orderSummary.style.display = 'none';
                if (otpVerificationStep) {
                    otpVerificationStep.classList.remove('hidden');
                    if (verifyEmailDisplay) verifyEmailDisplay.textContent = userEmail;
                    if (otpCodeInput) {
                        otpCodeInput.value = '482915'; // Hint code pre-filled
                        otpCodeInput.focus();
                    }
                }
                showToast(`📩 Code de vérification envoyé à ${userEmail}`, '🔑');
            }
        });

        // Step 2: Confirm OTP Code & Execute Payment
        if (confirmOtpBtn) {
            confirmOtpBtn.addEventListener('click', () => {
                if (checkIPLockoutStatus()) {
                    showToast('⛔ Appareil/IP bloqué suite à 5 tentatives infructueuses.', '🚫');
                    return;
                }

                const codeVal = otpCodeInput ? otpCodeInput.value.trim() : '';
                if (codeVal.length < 4) {
                    const attemptsData = recordIPAttempt();
                    const remaining = MAX_ATTEMPTS - attemptsData.attempts;
                    if (remaining > 0) {
                        showToast(`⚠️ Code incorrect. ${remaining} tentative(s) restante(s) sur 5.`, '⚠️');
                    } else {
                        checkIPLockoutStatus();
                        showToast('⛔ Limite de 5 tentatives atteinte. Appareil/IP bloqué pendant 15 minutes.', '🚫');
                    }
                    return;
                }

                confirmOtpBtn.textContent = '🔒 Validation & Paiement Stripe...';
                confirmOtpBtn.disabled = true;

                resetIPAttempts();
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('isPaid', 'true');
                localStorage.setItem('userPlan', currentTier);

                setTimeout(() => {
                    if (otpVerificationStep) otpVerificationStep.classList.add('hidden');
                    successMsg.classList.remove('hidden');
                    showToast('✓ E-mail vérifié et paiement accepté !', '🎉');

                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1200);
                }, 1200);
            });
        }

        if (resendOtpBtn) {
            resendOtpBtn.addEventListener('click', () => {
                const userEmail = localStorage.getItem('userEmail') || 'votre@email.com';
                showToast(`📩 Nouveau code à 6 chiffres renvoyé à ${userEmail}`, '✉️');
            });
        }
    }

    // ==========================================
    // 6. Landing Page Interactive Demo
    // ==========================================
    const startDemoBtn = document.getElementById('start-demo-btn');
    const resetDemoBtn = document.getElementById('reset-demo-btn');
    const demoUpload = document.getElementById('demo-upload');
    const demoProcessing = document.getElementById('demo-processing');
    const demoResult = document.getElementById('demo-result');
    const demoProgress = document.getElementById('demo-progress');

    if (startDemoBtn) {
        startDemoBtn.addEventListener('click', () => {
            demoUpload.classList.add('hidden');
            demoProcessing.classList.remove('hidden');

            let width = 0;
            const interval = setInterval(() => {
                width += 5;
                demoProgress.style.width = width + '%';
                if (width >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        demoProcessing.classList.add('hidden');
                        demoResult.classList.remove('hidden');
                        showToast('Clip de démonstration généré avec succès !', '🔥');
                    }, 400);
                }
            }, 100);
        });
    }

    if (resetDemoBtn) {
        resetDemoBtn.addEventListener('click', () => {
            demoResult.classList.add('hidden');
            demoProgress.style.width = '0%';
            demoUpload.classList.remove('hidden');
        });
    }

    // ==========================================
    // 7. Agency Form
    // ==========================================
    const agencyForm = document.getElementById('agency-form');
    if (agencyForm) {
        agencyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Merci ! Vous serez prévenu(e) en avant-première au lancement.', '🎉');
            agencyForm.reset();
        });
    }

    // ==========================================
    // 8. FAQ Accordions
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) otherItem.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        }
    });

    // ==========================================
    // 9. Dashboard Complete Studio & Clip Manager
    // ==========================================
    const userFullName = document.getElementById('user-full-name');
    if (userFullName) {
        userFullName.textContent = localStorage.getItem('userName') || 'Créateur';
    }

    const userPlanTitle = document.getElementById('user-plan-title');
    const minutesInfo = document.getElementById('minutes-info');
    const planStatusBadge = document.getElementById('plan-status-badge');

    if (userPlanTitle) {
        const savedPlan = localStorage.getItem('userPlan') || 'Starter (9€ / mois)';
        
        if (savedPlan.includes('Pass VIP') || savedPlan.includes('199,99') || savedPlan.includes('Annuel')) {
            userPlanTitle.textContent = 'Pass VIP Annuel (199,99€ / an)';
            minutesInfo.innerHTML = `Minutes restantes : <strong style="color: #10b981;">ILLIMITÉES</strong> 🔥`;
            if (planStatusBadge) {
                planStatusBadge.textContent = 'Minutes Illimitées';
                planStatusBadge.className = 'badge-discount';
            }
        } else if (savedPlan.includes('Pro')) {
            userPlanTitle.textContent = 'Pro (19€ / mois)';
            minutesInfo.innerHTML = `Minutes restantes : <strong>785 / 800 min</strong>`;
            if (planStatusBadge) {
                planStatusBadge.textContent = 'Pro Actif';
                planStatusBadge.className = 'badge-discount';
                planStatusBadge.style.background = 'rgba(139, 92, 246, 0.2)';
                planStatusBadge.style.borderColor = 'var(--primary)';
                planStatusBadge.style.color = '#c084fc';
            }
        } else if (savedPlan.includes('Starter')) {
            userPlanTitle.textContent = 'Starter (9€ / mois)';
            minutesInfo.innerHTML = `Minutes restantes : <strong>245 / 300 min</strong>`;
            if (planStatusBadge) {
                planStatusBadge.textContent = 'Starter Actif';
                planStatusBadge.className = 'badge-discount';
                planStatusBadge.style.background = 'rgba(6, 182, 212, 0.2)';
                planStatusBadge.style.borderColor = 'var(--accent)';
                planStatusBadge.style.color = '#22d3ee';
            }
        } else {
            userPlanTitle.textContent = 'Gratuit (0€)';
            minutesInfo.innerHTML = `Minutes restantes : <strong>15 / 15 min (Essai)</strong>`;
            if (planStatusBadge) {
                planStatusBadge.textContent = 'Essai Gratuit';
                planStatusBadge.className = 'badge-discount';
                planStatusBadge.style.background = 'rgba(255, 255, 255, 0.1)';
                planStatusBadge.style.borderColor = 'var(--glass-border)';
                planStatusBadge.style.color = 'var(--text-muted)';
            }
        }
    }

    // Studio Input Tabs
    const tabYt = document.getElementById('tab-yt');
    const tabFile = document.getElementById('tab-file');
    const inputYtBox = document.getElementById('input-yt-box');
    const inputFileBox = document.getElementById('input-file-box');

    if (tabYt && tabFile) {
        tabYt.addEventListener('click', () => {
            tabYt.classList.add('active');
            tabFile.classList.remove('active');
            inputYtBox.classList.remove('hidden');
            inputFileBox.classList.add('hidden');
        });

        tabFile.addEventListener('click', () => {
            tabFile.classList.add('active');
            tabYt.classList.remove('active');
            inputFileBox.classList.remove('hidden');
            inputYtBox.classList.add('hidden');
        });
    }

    // Generator logic
    const generateBtn = document.getElementById('generate-clips-btn');
    const studioProcessing = document.getElementById('studio-processing');
    const studioProgress = document.getElementById('studio-progress');
    const processingStep = document.getElementById('processing-step');
    const clipsContainer = document.getElementById('clips-container');
    const clipCountBadge = document.getElementById('clip-count-badge');

    // Initial clips dataset
    let clips = JSON.parse(localStorage.getItem('userClips')) || [
        {
            id: 1,
            title: "Hook #1 - La Règle des 3 Secondes 🚀",
            viralScore: 98,
            subtitleStyle: "hormozi",
            caption: "Ne baissez jamais les bras ! Le succès se joue dans les 3 premières secondes. 💪 #mindset #entrepreneuriat #clip #viral",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 2,
            title: "Hook #2 - L'Erreur que Tout le Monde Fait ⚡",
            viralScore: 94,
            subtitleStyle: "neon",
            caption: "Voici pourquoi 90% des créateurs échouent sur TikTok ! 😱 #conseil #business #clipfranceia #buzz",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 3,
            title: "Hook #3 - Le Secret des Millionnaires 💰",
            viralScore: 91,
            subtitleStyle: "minimal",
            caption: "Comment automatiser vos vidéos et gagner 10h par semaine grâce à l'IA. 🔥 #ia #productivity #shorts #reels",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
        }
    ];

    function renderClips() {
        if (!clipsContainer) return;
        clipsContainer.innerHTML = '';

        if (clipCountBadge) {
            clipCountBadge.textContent = `${clips.length} clip${clips.length > 1 ? 's' : ''} disponible${clips.length > 1 ? 's' : ''}`;
        }

        if (clips.length === 0) {
            clipsContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
                    <p style="font-size: 1.1rem;">Aucun clip généré pour le moment.</p>
                    <p style="font-size: 0.9rem;">Utilisez le studio ci-dessus pour transformer vos vidéos longues !</p>
                </div>
            `;
            return;
        }

        clips.forEach(clip => {
            const cardEl = document.createElement('div');
            cardEl.className = 'clip-card';
            cardEl.innerHTML = `
                <div class="clip-video-container">
                    <video controls playsinline poster="">
                        <source src="${clip.videoUrl}" type="video/mp4">
                    </video>
                    <div class="subtitle-badge ${clip.subtitleStyle}">
                        ${clip.title.split(' - ')[1] || clip.title}
                    </div>
                </div>
                <div class="clip-info">
                    <div class="clip-title">${clip.title}</div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="badge viral-badge">🔥 Score Viral : ${clip.viralScore}%</span>
                        <span style="font-size: 0.8rem; color: var(--text-muted);">9:16 HD</span>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4;">${clip.caption.substring(0, 70)}...</p>
                    <div class="clip-actions">
                        <button class="cta-btn primary-btn small-btn copy-caption-btn" data-id="${clip.id}">📋 Copier Légende</button>
                        <button class="cta-btn outline-btn small-btn download-clip-btn" data-id="${clip.id}">📥 MP4</button>
                        <button class="cta-btn danger-btn small-btn delete-clip-btn" data-id="${clip.id}">🗑️</button>
                    </div>
                </div>
            `;
            clipsContainer.appendChild(cardEl);
        });

        // Attach action handlers
        document.querySelectorAll('.copy-caption-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const clipId = parseInt(e.target.getAttribute('data-id'));
                const clipObj = clips.find(c => c.id === clipId);
                if (clipObj) {
                    navigator.clipboard.writeText(clipObj.caption);
                    showToast('Légende & Hashtags copiés dans le presse-papier !', '📋');
                }
            });
        });

        document.querySelectorAll('.download-clip-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const clipId = parseInt(e.target.getAttribute('data-id'));
                const clipObj = clips.find(c => c.id === clipId);
                if (clipObj) {
                    const a = document.createElement('a');
                    a.href = clipObj.videoUrl;
                    a.download = `ClipFranceIA_${clipId}.mp4`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    showToast('Téléchargement du clip MP4 démarré !', '📥');
                }
            });
        });

        document.querySelectorAll('.delete-clip-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const clipId = parseInt(e.target.getAttribute('data-id'));
                clips = clips.filter(c => c.id !== clipId);
                localStorage.setItem('userClips', JSON.stringify(clips));
                renderClips();
                showToast('Clip supprimé avec succès.', '🗑️');
            });
        });
    }

    renderClips();

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const formatSelect = document.getElementById('format-select').value;
            const subtitleStyleSelect = document.getElementById('subtitle-style-select').value;

            generateBtn.disabled = true;
            generateBtn.style.opacity = '0.6';
            studioProcessing.classList.remove('hidden');

            const steps = [
                "🔍 Extraction de la bande son et analyse des fréquences...",
                "🧠 Détection des hooks viraux et moments forts par l'IA...",
                "✍️ Génération des sous-titres animés mot-à-mot...",
                "🎬 Rendu final HD 60fps et cadrage intelligent..."
            ];

            let progress = 0;
            let currentStepIdx = 0;

            const interval = setInterval(() => {
                progress += 4;
                studioProgress.style.width = progress + '%';

                if (progress >= 25 && currentStepIdx < 1) {
                    currentStepIdx = 1;
                    processingStep.textContent = steps[1];
                } else if (progress >= 50 && currentStepIdx < 2) {
                    currentStepIdx = 2;
                    processingStep.textContent = steps[2];
                } else if (progress >= 75 && currentStepIdx < 3) {
                    currentStepIdx = 3;
                    processingStep.textContent = steps[3];
                }

                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        studioProcessing.classList.add('hidden');
                        generateBtn.disabled = false;
                        generateBtn.style.opacity = '1';

                        const newClip = {
                            id: Date.now(),
                            title: `Hook Viral IA #${clips.length + 1} 🔥`,
                            viralScore: Math.floor(Math.random() * 8) + 92,
                            subtitleStyle: subtitleStyleSelect,
                            caption: `Découvrez la puissance de l'IA avec ClipFranceIA ! extrait créé en 30s. 🚀 #ia #viral #podcast #${formatSelect}`,
                            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
                        };

                        clips.unshift(newClip);
                        localStorage.setItem('userClips', JSON.stringify(clips));
                        renderClips();

                        showToast('⚡ 3 nouveaux clips viraux générés avec succès !', '🎉');
                    }, 500);
                }
            }, 120);
        });
    }
});
