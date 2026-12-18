/* ==========================================================================
   Martín Sánchez Insfrán — app.js
   Language (DE/EN/ES), theme, navigation, scroll-spy, reveal, copy email.
   No third-party requests, no frameworks.
   ========================================================================== */
(function () {
    'use strict';

    var VALID = ['de', 'en', 'es'];

    var META = {
        de: {
            desc: 'Offizielle Website von Martín Sánchez Insfrán: Facharzt für Innere Medizin und Intensivmedizin in Asunción (Paraguay), mit geplantem Umzug nach Deutschland (FSP-Vorbereitung) und Gründer von AMPARAL. Publikationen (JAMA 2026) und Open-Source-Projekte.',
            ogTitle: 'Martín Sánchez Insfrán | Arzt in Anerkennung · Gründer von AMPARAL',
            ogLocale: 'de_DE',
            navOpen: 'Menü öffnen',
            navClose: 'Menü schließen',
            copy: 'Kopieren',
            copied: 'Kopiert!',
            copiedStatus: 'E-Mail-Adresse kopiert.'
        },
        en: {
            desc: 'Official website of Martín Sánchez Insfrán, MD: Internal Medicine and Critical Care specialist practicing in Asunción, Paraguay, planning to relocate to Germany (FSP preparation), and founder of AMPARAL. Publications (JAMA 2026) and open-source projects.',
            ogTitle: 'Martín Sánchez Insfrán, MD | Founder of AMPARAL · Internal Medicine & Critical Care',
            ogLocale: 'en_US',
            navOpen: 'Open menu',
            navClose: 'Close menu',
            copy: 'Copy',
            copied: 'Copied!',
            copiedStatus: 'Email address copied.'
        },
        es: {
            desc: 'Web oficial del Dr. Martín Sánchez Insfrán: especialista en Medicina Interna y Cuidados Intensivos en ejercicio en Asunción, Paraguay, con planes de traslado a Alemania (preparando el FSP) y fundador de AMPARAL. Publicaciones (JAMA 2026) y proyectos open source.',
            ogTitle: 'Dr. Martín Sánchez Insfrán | Fundador de AMPARAL · Medicina Interna y Cuidados Intensivos',
            ogLocale: 'es_ES',
            navOpen: 'Abrir menú',
            navClose: 'Cerrar menú',
            copy: 'Copiar',
            copied: '¡Copiado!',
            copiedStatus: 'Dirección de correo copiada.'
        }
    };

    var currentLang = 'de';

    function getLang() {
        var l = document.documentElement.getAttribute('data-lang');
        return VALID.indexOf(l) !== -1 ? l : 'de';
    }

    function setMeta(id, value) {
        if (!value) return;
        var el = document.getElementById(id);
        if (el) el.setAttribute('content', value);
    }

    /* ---------- Translation ---------- */
    function applyTranslations(lang) {
        var meta = META[lang];

        document.documentElement.lang = lang;
        document.documentElement.setAttribute('data-lang', lang);
        currentLang = lang;

        // Text nodes (leaf elements only)
        document.querySelectorAll('[data-de], [data-en], [data-es]').forEach(function (el) {
            var value = el.getAttribute('data-' + lang);
            if (value === null) return;
            if (el.tagName === 'TITLE') {
                document.title = value;
            } else {
                el.textContent = value;
            }
        });

        // Language-specific hrefs
        document.querySelectorAll('[data-de-href], [data-en-href], [data-es-href]').forEach(function (el) {
            var href = el.getAttribute('data-' + lang + '-href');
            if (href) el.setAttribute('href', href);
        });

        // Language-specific alt text
        document.querySelectorAll('[data-de-alt], [data-en-alt], [data-es-alt]').forEach(function (el) {
            var alt = el.getAttribute('data-' + lang + '-alt');
            if (alt !== null) el.setAttribute('alt', alt);
        });

        // Language-specific aria-label
        document.querySelectorAll('[data-de-aria-label], [data-en-aria-label], [data-es-aria-label]').forEach(function (el) {
            var label = el.getAttribute('data-' + lang + '-aria-label');
            if (label) el.setAttribute('aria-label', label);
        });

        // Language switcher state
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            var on = btn.id === 'btn-' + lang;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        // Mobile menu label
        var navToggle = document.getElementById('nav-toggle');
        if (navToggle) {
            var open = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-label', open ? meta.navClose : meta.navOpen);
        }

        // Copy button label (unless currently showing "copied")
        var copyBtn = document.getElementById('copy-email-btn');
        var copyText = document.getElementById('copy-btn-text');
        if (copyText && !(copyBtn && copyBtn.classList.contains('copied'))) {
            copyText.textContent = meta.copy;
        }

        // Meta tags (index only — legal pages don't carry these IDs)
        setMeta('meta-description', meta.desc);
        setMeta('og-description', meta.desc);
        setMeta('tw-description', meta.desc);
        setMeta('og-title', meta.ogTitle);
        setMeta('tw-title', meta.ogTitle);
        setMeta('og-locale', meta.ogLocale);

        document.documentElement.classList.remove('fout-prevent');
    }

    window.setLang = function (lang, options) {
        if (VALID.indexOf(lang) === -1) return;
        options = options || {};
        var initial = !!options.initial;
        var persist = options.persist !== false && !initial;
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var isHidden = document.documentElement.classList.contains('fout-prevent') || document.body.style.opacity === '0';

        if (persist) {
            try { localStorage.setItem('preferredLang', lang); } catch (e) {}
        }

        if (initial || isHidden || reduceMotion || lang === currentLang) {
            applyTranslations(lang);
            return;
        }

        // Soft crossfade while switching languages
        document.body.style.opacity = '0';
        window.setTimeout(function () {
            applyTranslations(lang);
            document.body.style.opacity = '';
        }, 170);
    };

    /* ---------- Theme ---------- */
    function syncThemeUI() {
        var dark = document.documentElement.getAttribute('data-theme') === 'dark';
        var btn = document.getElementById('theme-toggle');
        if (btn) btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }

    window.toggleTheme = function () {
        var d = document.documentElement;
        var next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        var apply = function () {
            if (next === 'dark') d.setAttribute('data-theme', 'dark');
            else d.removeAttribute('data-theme');
            try { localStorage.setItem('preferredTheme', next); } catch (e) {}
            syncThemeUI();
        };
        if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            try {
                document.startViewTransition(apply);
                return;
            } catch (e) { /* fall through */ }
        }
        apply();
    };

    /* ---------- Email copy ---------- */
    function legacyCopy(text, done) {
        try {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand('copy');
            document.body.removeChild(ta);
            done(!!ok);
        } catch (e) {
            done(false);
        }
    }

    function initCopyEmail() {
        var btn = document.getElementById('copy-email-btn');
        var textEl = document.getElementById('copy-btn-text');
        var statusEl = document.getElementById('copy-status');
        if (!btn || !textEl) return;

        btn.addEventListener('click', function () {
            var emailLink = document.querySelector('.contact-email');
            var email = emailLink
                ? emailLink.textContent.trim()
                : ('sanchez' + '.martin093' + '@' + 'gmail.com');

            var onCopied = function (ok) {
                if (!ok) return;
                var lang = currentLang || getLang();
                btn.classList.add('copied');
                textEl.textContent = META[lang].copied;
                if (statusEl) statusEl.textContent = META[lang].copiedStatus;

                window.clearTimeout(btn._copyTimer);
                btn._copyTimer = window.setTimeout(function () {
                    btn.classList.remove('copied');
                    var l = currentLang || getLang();
                    textEl.textContent = META[l].copy;
                    if (statusEl) statusEl.textContent = '';
                }, 2200);
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email)
                    .then(function () { onCopied(true); })
                    .catch(function () { legacyCopy(email, onCopied); });
            } else {
                legacyCopy(email, onCopied);
            }
        });
    }

    /* ---------- Anti-bot contact decryption ---------- */
    function initSecureData() {
        document.querySelectorAll('.secure-data').forEach(function (el) {
            var type = el.getAttribute('data-type');
            var p1 = el.getAttribute('data-p1') || '';
            var p2 = el.getAttribute('data-p2') || '';
            var p3 = el.getAttribute('data-p3') || '';
            var p4 = el.getAttribute('data-p4') || '';

            if (type === 'email') {
                var content = p1 + p2 + '@' + p3;
                var cls = el.getAttribute('data-class') || '';
                el.innerHTML = '';
                var a = document.createElement('a');
                a.href = 'mailto:' + content;
                a.textContent = content;
                if (cls) a.className = cls;
                el.appendChild(a);
            } else if (type === 'phone') {
                el.textContent = p1 + p2 + p3 + p4;
            } else if (type === 'address') {
                el.innerHTML = '';
                [p1, p2, p3].forEach(function (part, i) {
                    if (i > 0) el.appendChild(document.createElement('br'));
                    el.appendChild(document.createTextNode(part));
                });
            } else {
                return;
            }

            el.removeAttribute('data-p1');
            el.removeAttribute('data-p2');
            el.removeAttribute('data-p3');
            el.removeAttribute('data-p4');
            el.removeAttribute('data-type');
            el.removeAttribute('data-class');
            el.classList.remove('secure-data');
        });
    }

    /* ---------- Mobile navigation ---------- */
    function initNav() {
        var header = document.getElementById('site-header');
        var toggle = document.getElementById('nav-toggle');
        var menu = document.getElementById('nav-menu');
        if (!header || !toggle) return;

        function setOpen(open) {
            header.classList.toggle('nav-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            var meta = META[currentLang || getLang()];
            toggle.setAttribute('aria-label', open ? meta.navClose : meta.navOpen);
        }

        toggle.addEventListener('click', function () {
            setOpen(!header.classList.contains('nav-open'));
        });

        if (menu) {
            menu.querySelectorAll('a').forEach(function (a) {
                a.addEventListener('click', function () { setOpen(false); });
            });
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && header.classList.contains('nav-open')) {
                setOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener('click', function (e) {
            if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
        });

        var lastWide = window.innerWidth > 960;
        window.addEventListener('resize', function () {
            var wide = window.innerWidth > 960;
            if (wide !== lastWide) {
                lastWide = wide;
                if (wide) setOpen(false);
            }
        }, { passive: true });
    }

    /* ---------- Header state + scroll progress ---------- */
    function initScrollUI() {
        var header = document.getElementById('site-header');
        var bar = document.getElementById('scroll-progress');
        var ticking = false;

        function update() {
            ticking = false;
            var y = window.scrollY || window.pageYOffset || 0;
            if (header) header.classList.toggle('is-scrolled', y > 8);
            if (bar) {
                var max = document.documentElement.scrollHeight - window.innerHeight;
                var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
                bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
            }
        }

        function onScroll() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        update();
    }

    /* ---------- Scroll spy for section nav ---------- */
    function initScrollSpy() {
        var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
        if (!links.length || !('IntersectionObserver' in window)) return;

        var map = {};
        var targets = [];
        links.forEach(function (a) {
            var id = a.getAttribute('href').slice(1);
            var sec = document.getElementById(id);
            if (sec) {
                map[id] = a;
                targets.push(sec);
            }
        });
        if (!targets.length) return;

        function setActive(id) {
            links.forEach(function (a) {
                var on = a === map[id];
                a.classList.toggle('active', on);
                if (on) a.setAttribute('aria-current', 'location');
                else a.removeAttribute('aria-current');
            });
        }

        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

        targets.forEach(function (t) { spy.observe(t); });
    }

    /* ---------- Reveal on scroll ---------- */
    function initReveal() {
        var els = document.querySelectorAll('[data-reveal]');
        if (!els.length) return;

        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion || !('IntersectionObserver' in window)) {
            els.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

        els.forEach(function (el) { observer.observe(el); });
    }

    /* ---------- Boot ---------- */
    function boot() {
        var lang = getLang();

        // Apply the language selected by init.js without animation
        applyTranslations(lang);
        if (lang !== 'de') {
            try { sessionStorage.setItem('sessionLang', lang); } catch (e) {}
        }

        syncThemeUI();
        initNav();
        initScrollUI();
        initScrollSpy();
        initReveal();
        initCopyEmail();
        initSecureData();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
