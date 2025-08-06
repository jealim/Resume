
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contact-form");
    const commentForm = document.getElementById("comment-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();
            alert("Thank you for your message! We will get back to you soon.");
            contactForm.reset();
        });
    }

    if (commentForm) {
        commentForm.addEventListener("submit", function(event) {
            event.preventDefault();
            const commentInput = document.getElementById("comment-input").value;
            const commentsSection = document.getElementById("comments-section");
            const newComment = document.createElement("p");
            newComment.textContent = commentInput;
            commentsSection.appendChild(newComment);
            commentForm.reset();
        });
    }

    const downloadButton = document.getElementById("download-resume");
    if (downloadButton) {
        downloadButton.addEventListener("click", function() {
            alert("Resume downloaded!");
        });
    }
});