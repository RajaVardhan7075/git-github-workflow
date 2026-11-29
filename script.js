// Select all copy buttons
const copyButtons = document.querySelectorAll(".copy-btn");

// Add click event to each button
copyButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        // Get the command from the button
        const command = button.getAttribute("data-command");

        try {
            // Copy command to clipboard
            await navigator.clipboard.writeText(command);

            // Show success message
            button.textContent = "Copied!";

            // Restore original button text
            setTimeout(function () {
                button.textContent = "Copy";
            }, 1500);

        } catch (error) {

            button.textContent = "Copy failed";

            setTimeout(function () {
                button.textContent = "Copy";
            }, 1500);

            console.error("Clipboard error:", error);
        }

    });

});