
document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("gallery-lightbox");

    if (!grid || !lightbox) return;

    const items = [...grid.querySelectorAll(".gallery-item")];

    const viewerImage = document.getElementById("gallery-lightbox-image");
    const viewerCaption = document.getElementById("gallery-lightbox-caption");
    const counter = document.getElementById("gallery-counter");

    const closeBtn = document.getElementById("gallery-close");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");

    if (!items.length) return;

    let currentIndex = 0;
    let previousFocus = null;

    // Scroll reveal
    document.documentElement.classList.add("gallery-js");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.08,
            rootMargin: "0px 0px 60px 0px"
        });

        items.forEach(item => observer.observe(item));

    } else {
        items.forEach(item => item.classList.add("is-visible"));
    }

    // Update Lightbox
    function updateViewer() {

        const item = items[currentIndex];
        const image = item.querySelector("img");

        viewerImage.src = item.dataset.full;
        viewerImage.alt = image.alt;

        viewerCaption.textContent = image.alt;

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(items.length).padStart(2, "0");

        prevBtn.disabled = items.length < 2;
        nextBtn.disabled = items.length < 2;
    }

    // Open
    function openViewer(index) {

        currentIndex = index;
        previousFocus = document.activeElement;

        updateViewer();

        lightbox.hidden = false;
        document.body.classList.add("gallery-viewer-open");

        requestAnimationFrame(() => {
            lightbox.classList.add("is-open");
            closeBtn.focus();
        });
    }

    // Close
    function closeViewer() {

        lightbox.classList.remove("is-open");

        document.body.classList.remove("gallery-viewer-open");

        setTimeout(() => {
            lightbox.hidden = true;
            viewerImage.src = "";

            if (previousFocus) previousFocus.focus();

        }, 300);
    }

    // Previous / Next
    function showNext() {

        currentIndex = (currentIndex + 1) % items.length;
        updateViewer();

    }

    function showPrevious() {

        currentIndex =
            (currentIndex - 1 + items.length) % items.length;

        updateViewer();

    }

    // Click gallery images
    items.forEach((item, index) => {

        item.addEventListener("click", event => {

            event.preventDefault();
            openViewer(index);

        });

    });

    closeBtn.addEventListener("click", closeViewer);
    prevBtn.addEventListener("click", showPrevious);
    nextBtn.addEventListener("click", showNext);

    // Click background to close
    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeViewer();
        }

    });

    // Keyboard controls
    document.addEventListener("keydown", event => {

        if (lightbox.hidden) return;

        if (event.key === "Escape") {
            closeViewer();
        }

        if (event.key === "ArrowRight") {
            showNext();
        }

        if (event.key === "ArrowLeft") {
            showPrevious();
        }

        // Keep keyboard focus inside the dialog
        if (event.key === "Tab") {

            const focusable = [
                closeBtn,
                prevBtn,
                nextBtn
            ];

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }

        }

    });

});
