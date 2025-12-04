// Initialize Google Translate
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,el',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}

// Language switcher functionality
let currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', function () {
    const languageSwitch = document.getElementById('languageSwitch');
    const currentLangSpan = document.getElementById('currentLang');

    if (languageSwitch) {
        languageSwitch.addEventListener('click', function (e) {
            e.preventDefault();
            toggleLanguage();
        });
    }
});

function toggleLanguage() {
    const currentLangSpan = document.getElementById('currentLang');

    if (currentLanguage === 'en') {
        // Switch to Greek
        changeLanguage('el');
        currentLanguage = 'el';
        if (currentLangSpan) currentLangSpan.textContent = 'EL';
    } else {
        // Switch to English
        changeLanguage('en');
        currentLanguage = 'en';
        if (currentLangSpan) currentLangSpan.textContent = 'EN';
    }
}

function changeLanguage(lang) {
    // Wait for Google Translate to be ready
    const checkGoogleTranslate = setInterval(function () {
        const selectElement = document.querySelector('.goog-te-combo');
        if (selectElement) {
            clearInterval(checkGoogleTranslate);
            selectElement.value = lang;
            selectElement.dispatchEvent(new Event('change'));
        }
    }, 100);

    // Stop checking after 5 seconds
    setTimeout(function () {
        clearInterval(checkGoogleTranslate);
    }, 5000);
}




