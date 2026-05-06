// Function to update character count and manage limit state
function updateCharCount(inputElement, charCountElement, maxCharsElement) {
    const maxLength = inputElement.getAttribute('maxlength');
    const currentLength = inputElement.value.length;

    // Update the character count display
    charCountElement.textContent = currentLength;

    // Remove previous classes
    inputElement.classList.remove('warning', 'limit-reached');

    // Add appropriate class based on character count
    if (currentLength === parseInt(maxLength)) {
        // Limit reached
        inputElement.classList.add('limit-reached');
    } else if (currentLength >= parseInt(maxLength) * 0.8) {
        // Warning state (80% of limit)
        inputElement.classList.add('warning');
    }
}

// Get the input element with maxlength attribute
const input = document.querySelector('textarea[maxlength]');

if (input) {
    // Find the corresponding character count and max chars elements
    const group = input.parentElement;
    const charCountElement = group.querySelector('[id^="charCount"]');
    const maxCharsElement = group.querySelector('[id^="maxChars"]');

    if (charCountElement && maxCharsElement) {
        // Set initial max chars display
        maxCharsElement.textContent = input.getAttribute('maxlength');

        // Add event listeners for real-time updates
        input.addEventListener('input', () => {
            updateCharCount(input, charCountElement, maxCharsElement);
        });

        // Also handle paste events
        input.addEventListener('paste', () => {
            setTimeout(() => {
                updateCharCount(input, charCountElement, maxCharsElement);
            }, 0);
        });

        // Prevent typing beyond the limit (additional fallback)
        input.addEventListener('keypress', (e) => {
            const maxLength = parseInt(input.getAttribute('maxlength'));
            if (input.value.length >= maxLength) {
                e.preventDefault();
            }
        });
    }
}
