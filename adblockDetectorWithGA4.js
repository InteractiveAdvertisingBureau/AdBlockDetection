window.adblockDetector.init({
    found: function () {
        if (typeof gtag === 'function') {
            gtag('event', 'adblock_detected', {
                adblock_status: 'detected'
            });
        }
    },

    notFound: function () {
        if (typeof gtag === 'function') {
            gtag('event', 'adblock_not_detected', {
                adblock_status: 'not_detected'
            });
        }
    }
});