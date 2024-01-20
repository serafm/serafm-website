document.getElementById("translateButton").addEventListener("click", function () {
    translateText();
});

function translateText() {
    var elements = document.getElementsByClassName("translatable");

    for (var i = 0; i < elements.length; i++) {
        var element = elements[i];
        var originalText = element.getAttribute("data-original");

        // Simulate translation by replacing the text content
        // In a real-world scenario, you would call an API for translation
        var translatedText = getTranslation(originalText, "el"); // Assuming 'el' is the language code for Greek

        element.textContent = translatedText;
    }
}

function getTranslation(text, targetLanguage) {
    // In a real-world scenario, you would make an API call to a translation service
    // For simplicity, let's return a hardcoded translation for this example
    var translations = {
        "Hello, how are you?": "Γεια σας, πώς είστε;",
        "This is a sample text.": "Αυτό είναι ένα δείγμα κειμένου."
        // Add more translations as needed
    };

    return translations[text] || text; // Return the translation or the original text if not found
}




