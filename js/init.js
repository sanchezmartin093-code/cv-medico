/* Synchronous bootstrap (loaded in <head>): language + theme before first paint.
   No network requests: language comes from ?lang=, saved preference or the browser's Accept-Language. */
(function () {
    var d = document.documentElement;
    d.classList.add('js');

    var valid = ['de', 'en', 'es'];
    var lang = null;
    var qp = null;

    try { qp = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    if (qp && valid.indexOf(qp) !== -1) {
        lang = qp;
        try { localStorage.setItem('preferredLang', qp); } catch (e) {}
    }
    if (!lang) {
        try {
            var saved = localStorage.getItem('preferredLang');
            if (saved && valid.indexOf(saved) !== -1) lang = saved;
        } catch (e) {}
    }
    if (!lang) {
        var navs = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || ''];
        for (var i = 0; i < navs.length; i++) {
            var l = String(navs[i]).toLowerCase();
            if (l.indexOf('es') === 0) { lang = 'es'; break; }
            if (l.indexOf('de') === 0) { lang = 'de'; break; }
            if (l.indexOf('en') === 0) { lang = 'en'; break; }
        }
    }
    if (!lang) lang = 'de';

    d.lang = lang;
    d.setAttribute('data-lang', lang);

    if (lang !== 'de') {
        d.classList.add('fout-prevent');
        // Failsafe: never leave the page hidden if app.js fails to load
        setTimeout(function () { d.classList.remove('fout-prevent'); }, 1200);
    }

    try {
        if (localStorage.getItem('preferredTheme') === 'dark') {
            d.setAttribute('data-theme', 'dark');
        }
    } catch (e) {}
})();
