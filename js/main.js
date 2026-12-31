/* ==========================================================================
   Kefpreneur — Shared Site Interactions, Filters, Accordions, Modal & Loom
   ========================================================================== */

(function () {
  'use strict';

  /**
   * LOOM INTRO VIDEO CONFIGURATION
   * To embed your live Loom intro video on the homepage:
   * Paste your Loom share or embed URL below, e.g.:
   * 'https://www.loom.com/embed/YOUR_VIDEO_ID'
   * Leave empty ('') to show the conversion-ready preview card with Calendly fallback.
   */
  const LOOM_EMBED_URL = '';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const mobileClose = document.querySelector('[data-mobile-close]');

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    if (mobileClose) {
      mobileClose.addEventListener('click', closeMobileDrawer);
    }

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeMobileDrawer();
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     2. Desktop Services Dropdown Accessibility
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const open = dropdown.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Loom Intro Video Player on Homepage
  ------------------------------------------------------------------------ */
  const loomFrame = document.querySelector('[data-loom-frame]');
  const loomPlayBtn = document.querySelector('[data-loom-play]');

  if (loomFrame && loomPlayBtn) {
    const configuredUrl = loomFrame.getAttribute('data-loom-url') || LOOM_EMBED_URL;
    if (configuredUrl) {
      // Auto-load iframe if user already put a Loom URL directly in HTML/JS
      loomPlayBtn.addEventListener('click', () => {
        const embedUrl = configuredUrl.includes('/share/')
          ? configuredUrl.replace('/share/', '/embed/')
          : configuredUrl;
        loomFrame.innerHTML = `<iframe src="${embedUrl}?autoplay=1" allowfullscreen allow="autoplay; fullscreen" title="Kefpreneur Loom Intro Video"></iframe>`;
      });
    } else {
      loomPlayBtn.addEventListener('click', () => {
        const center = loomFrame.querySelector('.loom-center');
        if (!center) return;
        center.innerHTML = `
          <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(221,233,241,0.28); border-radius: 16px; padding: 20px 22px; max-width: 420px; backdrop-filter: blur(8px);">
            <span style="display:inline-block; font-size:11px; font-family:var(--font-mono); letter-spacing:0.08em; text-transform:uppercase; color:#dde9f1; margin-bottom:8px;">Intro Video Coming Soon</span>
            <h3 style="font-size:18px; margin-bottom:8px; color:#fff;">Loom Walkthrough In Production</h3>
            <p style="font-size:13.5px; color:rgba(221,233,241,0.88); margin-bottom:16px;">Want a live personal walkthrough right now? Book a quick, no-pressure 15-minute discovery call.</p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <a href="https://calendly.com/kefpreneur/" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-sm">Book Free Discovery Call</a>
              <a href="./contact/" class="btn btn-outline-light btn-sm">Send an Enquiry</a>
            </div>
          </div>
        `;
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Filter Tabs (Services, Case Studies, and Full FAQ Page)
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const groupName = group.getAttribute('data-filter-group');
    const tabs = group.querySelectorAll('[data-filter]');

    function applyFilter(value) {
      const targets = document.querySelectorAll(`[data-filter-target="${groupName}"]`);
      tabs.forEach((tab) => {
        const active = tab.getAttribute('data-filter') === value;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      targets.forEach((el) => {
        const cat = el.getAttribute('data-category');
        const show = value === 'all' || cat === value;
        el.classList.toggle('hidden', !show);
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyFilter(tab.getAttribute('data-filter'));
      });
    });

    // Support URL hash shortcuts like #services-technical-writing
    if (groupName === 'services') {
      document.querySelectorAll('[data-service-jump]').forEach((link) => {
        link.addEventListener('click', () => {
          const cat = link.getAttribute('data-service-jump');
          if (cat) applyFilter(cat);
        });
      });
    }
  });

  /* ------------------------------------------------------------------------
     5. Expandable Accessible FAQ Accordions
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-accordion]').forEach((container) => {
    container.querySelectorAll('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Keep clean by closing siblings in same list
        container.querySelectorAll('.faq-item.open').forEach((sibling) => {
          if (sibling !== item) {
            sibling.classList.remove('open');
            const sBtn = sibling.querySelector('.faq-trigger');
            if (sBtn) sBtn.setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Case Studies Rendering & Full 8-Section Consulting Engagement Modal
  ------------------------------------------------------------------------ */
  const caseStudies = window.KEF_CASE_STUDIES || [];
  const modal = document.querySelector('[data-case-modal]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalBody = document.querySelector('[data-modal-body]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');

  function buildDossierHTML(cs, contactPath) {
    const diagramHTML = cs.diagram
      .map((step, i) => `<span class="diagram-node">${step}</span>${i < cs.diagram.length - 1 ? '<span class="diagram-arrow">→</span>' : ''}`)
      .join('');

    const outcomesHTML = cs.outcomes
      .map((o) => `<div class="outcome-tile"><strong>${o.metric}</strong><span>${o.label}</span></div>`)
      .join('');

    const deliverablesHTML = cs.deliverables
      .map((d) => `<li><span class="check-icon">✓</span><span>${d}</span></li>`)
      .join('');

    const toolsHTML = cs.tools.map((t) => `<span class="tool-chip">${t}</span>`).join('');

    return `
      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">01</span>
          <h4>Project overview</h4>
        </div>
        <div class="dossier-meta-grid">
          <div class="dossier-meta-item"><span>Project Name</span><strong>${cs.title}</strong></div>
          <div class="dossier-meta-item"><span>Service Category</span><strong>${cs.category}</strong></div>
          <div class="dossier-meta-item"><span>Project Type</span><strong>${cs.projectType}</strong></div>
          <div class="dossier-meta-item"><span>Project Duration</span><strong>${cs.duration}</strong></div>
          <div class="dossier-meta-item" style="grid-column: span 2;"><span>Tools &amp; Technologies</span><div class="tool-chips" style="margin-top:6px;">${toolsHTML}</div></div>
        </div>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">02</span>
          <h4>The challenge</h4>
        </div>
        <p>${cs.challenge}</p>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">03</span>
          <h4>The investigation</h4>
        </div>
        <p>${cs.investigation}</p>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">04</span>
          <h4>The solution</h4>
        </div>
        <p>${cs.solution}</p>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">05</span>
          <h4>The implementation</h4>
        </div>
        <div class="workflow-diagram" aria-label="Architecture flow diagram">${diagramHTML}</div>
        <p>${cs.implementation}</p>
        <div style="margin-top: 6px;">
          <a href="${cs.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">
            Watch Walkthrough on YouTube ↗
          </a>
        </div>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">06</span>
          <h4>The outcome</h4>
        </div>
        <div class="outcome-grid">${outcomesHTML}</div>
        <p style="font-size: 12.5px; color: var(--ink-500);">${cs.outcomeNote}</p>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">07</span>
          <h4>Deliverables</h4>
        </div>
        <ul class="check-list">${deliverablesHTML}</ul>
      </div>

      <div class="dossier-section">
        <div class="dossier-section-head">
          <span class="dossier-num">08</span>
          <h4>Key lessons</h4>
        </div>
        <p>${cs.lessons}</p>
      </div>

      <div style="padding-top: 20px; border-top: 1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <div>
          <strong style="display:block; color:var(--ink-900); font-size:15px;">Need a similar system for your business?</strong>
          <span style="font-size:13.5px; color:var(--ink-500);">Let’s tailor this approach to your stack and workflow.</span>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="${contactPath}?service=${encodeURIComponent(cs.category === 'Business Automation' ? 'Business Automation' : cs.category === 'Technical Writing' ? 'Technical Documentation' : 'Product Tutorials')}&ref=${encodeURIComponent(cs.title)}" class="btn btn-primary btn-sm">Request Similar Project</a>
          <a href="https://calendly.com/kefpreneur/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Book Discovery Call</a>
        </div>
      </div>
    `;
  }

  function openCaseModal(id, contactPath) {
    const cs = caseStudies.find((c) => c.id === id);
    if (!cs || !modal || !modalBody || !modalTitle) return;
    modalTitle.innerHTML = `
      <div>
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px; flex-wrap:wrap;">
          <span class="badge-independent">Independent Project</span>
          <span class="badge-cat">${cs.category}</span>
          <span style="font-family:var(--font-mono); font-size:12px; color:var(--ink-500);">Case Study ${cs.number}</span>
        </div>
        <h3 style="font-size:20px; font-weight:800;">${cs.title}</h3>
      </div>
    `;
    modalBody.innerHTML = buildDossierHTML(cs, contactPath || './contact/');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-sheet').scrollTop = 0;
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCaseModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseModal();
      closeMobileDrawer();
    }
  });

  // Render Case Study cards wherever [data-case-grid] exists
  const caseGrid = document.querySelector('[data-case-grid]');
  if (caseGrid && caseStudies.length) {
    const contactPath = caseGrid.getAttribute('data-contact-path') || './contact/';
    const mode = caseGrid.getAttribute('data-mode') || 'cards';

    if (mode === 'cards') {
      caseGrid.innerHTML = caseStudies
        .map(
          (cs) => `
        <article class="case-card reveal" data-filter-target="cases" data-category="${cs.categorySlug}" id="${cs.id}">
          <div>
            <div class="case-badges">
              <span class="badge-independent">Independent Project</span>
              <span class="badge-cat">${cs.category}</span>
              <span class="badge-index">${cs.number}</span>
            </div>
            <h3>${cs.title}</h3>
            <div class="case-summary-block">
              <p><strong>The problem:</strong> ${cs.shortProblem}</p>
              <p><strong>The solution:</strong> ${cs.shortSolution}</p>
            </div>
          </div>
          <div>
            <div class="tool-chips" style="margin-bottom: 16px;">
              ${cs.tools.map((t) => `<span class="tool-chip">${t}</span>`).join('')}
            </div>
            <div class="case-card-footer">
              <button type="button" class="btn btn-primary btn-sm" data-open-case="${cs.id}">
                Read Full Case Study →
              </button>
              <a href="${cs.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                View Demo ↗
              </a>
            </div>
          </div>
        </article>
      `
        )
        .join('');

      caseGrid.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openCaseModal(btn.getAttribute('data-open-case'), contactPath);
        });
      });

      // Open automatically if linked via ?study=id
      const params = new URLSearchParams(window.location.search);
      const studyParam = params.get('study');
      if (studyParam) {
        openCaseModal(studyParam, contactPath);
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact Page — Pre-fill from Query Params + Client Validation Polish
        Works seamlessly with @formspree/ajax SDK (formId: 'mkjbypza')
  ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('kef-inquiry-form');
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const refParam = params.get('ref');
    const serviceSelect = contactForm.querySelector('#service');
    const messageArea = contactForm.querySelector('#project-details');

    if (serviceParam && serviceSelect) {
      const normalized = serviceParam.toLowerCase();
      for (const opt of serviceSelect.options) {
        if (opt.value.toLowerCase() === normalized || normalized.includes(opt.value.toLowerCase())) {
          serviceSelect.value = opt.value;
          break;
        }
      }
    }

    if (refParam && messageArea && !messageArea.value) {
      messageArea.value = `Interested in: ${refParam}\n\nHere's a quick overview of what we're trying to solve:\n`;
    }

    // Live character count
    const charCounter = document.querySelector('[data-char-count]');
    if (messageArea && charCounter) {
      const updateCount = () => {
        charCounter.textContent = `${messageArea.value.length} / 2000 characters`;
      };
      messageArea.addEventListener('input', updateCount);
      updateCount();
    }

    // Client-side validation before @formspree/ajax submits
    const submitBtn = contactForm.querySelector('[data-fs-submit-btn]');
    const formErrorBanner = document.getElementById('form-error-banner');
    const formSuccessBanner = document.getElementById('form-success-banner');

    function setFieldError(field, msg) {
      const errEl = contactForm.querySelector(`[data-client-error="${field.id}"]`);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) errEl.textContent = msg || '';
    }

    function validateField(field) {
      if (field.type === 'checkbox') {
        if (field.required && !field.checked) {
          setFieldError(field, 'Please confirm permission so I can reply to your inquiry.');
          return false;
        }
        setFieldError(field, '');
        return true;
      }

      const val = field.value.trim();
      if (field.required && !val) {
        setFieldError(field, 'This field is required.');
        return false;
      }
      if (field.type === 'email' && val) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!emailOk) {
          setFieldError(field, 'Please enter a valid work email address.');
          return false;
        }
      }
      if (field.id === 'project-details' && val.length < 20) {
        setFieldError(field, 'Please share at least 20 characters about your project or challenge.');
        return false;
      }
      setFieldError(field, '');
      return true;
    }

    const validatedFields = Array.from(contactForm.querySelectorAll('input:not([name="_gotcha"]), select, textarea'));
    validatedFields.forEach((f) => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => {
        if (f.getAttribute('aria-invalid') === 'true') validateField(f);
      });
    });

    // Capture phase validation so invalid forms never fire a wasted network call
    contactForm.addEventListener(
      'submit',
      (e) => {
        // Spam honeypot check
        const hp = contactForm.querySelector('input[name="_gotcha"]');
        if (hp && hp.value.trim() !== '') {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }

        let allValid = true;
        validatedFields.forEach((f) => {
          if (!validateField(f)) allValid = false;
        });

        if (!allValid) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        if (submitBtn) {
          submitBtn.dataset.originalLabel = submitBtn.textContent;
          submitBtn.textContent = 'Sending Enquiry...';
        }
      },
      true
    );

    // Observe Formspree SDK success / error DOM mutations to show polished banners
    if (formSuccessBanner) {
      const obs = new MutationObserver(() => {
        if (formSuccessBanner.textContent.trim().length > 0) {
          formSuccessBanner.classList.add('visible');
          contactForm.reset();
          if (submitBtn && submitBtn.dataset.originalLabel) {
            submitBtn.textContent = submitBtn.dataset.originalLabel;
          }
          formSuccessBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      obs.observe(formSuccessBanner, { childList: true, subtree: true, characterData: true });
    }

    if (formErrorBanner) {
      const obsErr = new MutationObserver(() => {
        if (formErrorBanner.textContent.trim().length > 0) {
          formErrorBanner.classList.add('visible');
          if (submitBtn && submitBtn.dataset.originalLabel) {
            submitBtn.textContent = submitBtn.dataset.originalLabel;
          }
        }
      });
      obsErr.observe(formErrorBanner, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ------------------------------------------------------------------------
     7b. Advertise Page — Package Picker + Form Validation (Formspree mkjbypza)
  ------------------------------------------------------------------------ */
  const advertiseForm = document.getElementById('kef-advertise-form');
  if (advertiseForm) {
    const pkgSelect = advertiseForm.querySelector('#adv-package');
    const advMsg = advertiseForm.querySelector('#adv-details');
    const advCharCounter = document.querySelector('[data-adv-char-count]');
    const advSubmitBtn = advertiseForm.querySelector('[data-fs-submit-btn]');
    const advErrorBanner = document.getElementById('advertise-error-banner');
    const advSuccessBanner = document.getElementById('advertise-success-banner');

    // Package select buttons scroll smoothly to form and pre-select package
    document.querySelectorAll('[data-pick-package]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-pick-package');
        if (pkgSelect && chosen) {
          pkgSelect.value = chosen;
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'advertise_package_select', package_name: chosen });
        const formAnchor = document.getElementById('advertise-enquiry');
        if (formAnchor) {
          formAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(() => {
          const nameInput = document.getElementById('adv-name');
          if (nameInput) nameInput.focus();
        }, 450);
      });
    });

    if (advMsg && advCharCounter) {
      const updateAdvCount = () => {
        advCharCounter.textContent = `${advMsg.value.length} / 2000 characters`;
      };
      advMsg.addEventListener('input', updateAdvCount);
      updateAdvCount();
    }

    function setAdvError(field, msg) {
      const errEl = advertiseForm.querySelector(`[data-client-error="${field.id}"]`);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) errEl.textContent = msg || '';
    }

    function validateAdvField(field) {
      if (field.type === 'checkbox') {
        if (field.required && !field.checked) {
          setAdvError(field, 'Please confirm permission so I can reply to your enquiry.');
          return false;
        }
        setAdvError(field, '');
        return true;
      }

      const val = field.value.trim();
      if (field.required && !val) {
        setAdvError(field, 'This field is required.');
        return false;
      }
      if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setAdvError(field, 'Please enter a valid work email address.');
        return false;
      }
      if (field.type === 'url' && val && !/^https?:\/\/.+\..+/.test(val)) {
        setAdvError(field, 'Please enter a full URL starting with https://');
        return false;
      }
      if (field.id === 'adv-details' && val.length < 20) {
        setAdvError(field, 'Please share at least 20 characters about your product and goals.');
        return false;
      }
      setAdvError(field, '');
      return true;
    }

    const advFields = Array.from(advertiseForm.querySelectorAll('input:not([name="_gotcha"]):not([type="hidden"]), select, textarea'));
    advFields.forEach((f) => {
      f.addEventListener('blur', () => validateAdvField(f));
      f.addEventListener('input', () => {
        if (f.getAttribute('aria-invalid') === 'true') validateAdvField(f);
      });
    });

    advertiseForm.addEventListener(
      'submit',
      (e) => {
        const hp = advertiseForm.querySelector('input[name="_gotcha"]');
        if (hp && hp.value.trim() !== '') {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        let ok = true;
        advFields.forEach((f) => {
          if (!validateAdvField(f)) ok = false;
        });
        if (!ok) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const firstBad = advertiseForm.querySelector('[aria-invalid="true"]');
          if (firstBad) firstBad.focus();
          return;
        }
        if (advSubmitBtn) {
          advSubmitBtn.dataset.originalLabel = advSubmitBtn.textContent;
          advSubmitBtn.textContent = 'Sending Partnership Enquiry...';
        }
      },
      true
    );

    if (advSuccessBanner) {
      const obs = new MutationObserver(() => {
        if (advSuccessBanner.textContent.trim().length > 0) {
          advSuccessBanner.classList.add('visible');
          advertiseForm.reset();
          if (advSubmitBtn && advSubmitBtn.dataset.originalLabel) {
            advSubmitBtn.textContent = advSubmitBtn.dataset.originalLabel;
          }
          advSuccessBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      obs.observe(advSuccessBanner, { childList: true, subtree: true, characterData: true });
    }

    if (advErrorBanner) {
      const obsErr = new MutationObserver(() => {
        if (advErrorBanner.textContent.trim().length > 0) {
          advErrorBanner.classList.add('visible');
          if (advSubmitBtn && advSubmitBtn.dataset.originalLabel) {
            advSubmitBtn.textContent = advSubmitBtn.dataset.originalLabel;
          }
        }
      });
      obsErr.observe(advErrorBanner, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ------------------------------------------------------------------------
     8. Smooth Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Copyright Year
  ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------------------------------------------------------------
     10. GTM dataLayer Activity & Conversion Tracking
  ------------------------------------------------------------------------ */
  function trackEvent(eventName, payload) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: eventName }, payload || {}));
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href') || '';
      if (href.includes('calendly.com')) {
        trackEvent('calendly_click', { cta_text: link.textContent.trim(), page_path: window.location.pathname });
      } else if (href.includes('fromkef.substack.com')) {
        trackEvent('newsletter_substack_click', { cta_text: link.textContent.trim(), page_path: window.location.pathname });
      } else if (link.classList.contains('partner-card')) {
        const nameEl = link.querySelector('.partner-name');
        trackEvent('partner_post_click', { partner_name: nameEl ? nameEl.textContent.trim() : href });
      } else if (href.includes('contact/?service=')) {
        trackEvent('service_cta_click', { cta_text: link.textContent.trim(), target_url: href });
      }
    }

    const caseBtn = e.target.closest('[data-open-case]');
    if (caseBtn) {
      trackEvent('case_study_open', { case_study_id: caseBtn.getAttribute('data-open-case') });
    }

    const loomBtn = e.target.closest('[data-loom-play]');
    if (loomBtn) {
      trackEvent('loom_video_play', { page_path: window.location.pathname });
    }
  });
})();
