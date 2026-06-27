document.addEventListener("DOMContentLoaded", function () {

    // 1. Navigation and Tab Switching Logic

    const navLinks = document.querySelectorAll(".nav-link");

    const tabContents = document.querySelectorAll(".tab-content");





    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const targetTab = this.getAttribute("data-tab");

            switchTab(targetTab);

        });

    });





    window.switchTab = function (tabId) {

        navLinks.forEach(l => l.classList.remove("active"));

        tabContents.forEach(c => c.classList.remove("active"));





        const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);

        const activeContent = document.getElementById(`${tabId}-tab`);





        if (activeLink) activeLink.classList.add("active");

        if (activeContent) activeContent.classList.add("active");





        closePdfViewer();

        window.scrollTo({ top: 0, behavior: 'smooth' });

    }

    /**

 * OUR TEAM SECTION TAB NAVIGATIONAL HANDLER

 */

    document.addEventListener("DOMContentLoaded", function () {

        const navLinks = document.querySelectorAll(".nav-link");

        const tabContents = document.querySelectorAll(".tab-content");





        window.switchTab = function (tabId) {

            navLinks.forEach(l => l.classList.remove("active"));

            tabContents.forEach(c => c.classList.remove("active"));





            const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);

            const activeContent = document.getElementById(`${tabId}-tab`);





            if (activeLink) activeLink.classList.add("active");

            if (activeContent) activeContent.classList.add("active");





            window.scrollTo({ top: 0, behavior: 'smooth' });

        }

    });





    document.addEventListener("DOMContentLoaded", function () {

        // 1. Navigation and Tab Switching Logic

        const navLinks = document.querySelectorAll(".nav-link");

        const tabContents = document.querySelectorAll(".tab-content");





        navLinks.forEach(link => {

            link.addEventListener("click", function (e) {

                e.preventDefault();

                const targetTab = this.getAttribute("data-tab");

                switchTab(targetTab);

            });

        });





        window.switchTab = function (tabId) {

            navLinks.forEach(l => l.classList.remove("active"));

            tabContents.forEach(c => c.classList.remove("active"));





            const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);

            const activeContent = document.getElementById(`${tabId}-tab`);





            if (activeLink) activeLink.classList.add("active");

            if (activeContent) activeContent.classList.add("active");





            closePdfViewer();

            window.scrollTo({ top: 0, behavior: 'smooth' });

        };





        // 2. Window Clicks for Modals

        const modal = document.getElementById("donate-modal");

        const pdfModal = document.getElementById("pdf-popup-modal");





        window.addEventListener("click", (e) => {

            if (e.target === modal) {

                modal.style.display = "none";

            }

            if (e.target === pdfModal) {

                closePdfViewer();

            }

        });





        // 3. Patrika PDF Floating Pop-up Logic

        const viewPdfBtns = document.querySelectorAll(".view-pdf-btn");

        const iframeViewer = document.getElementById("pdf-iframe");

        const modalTitle = document.getElementById("pdf-modal-title");





        viewPdfBtns.forEach(btn => {

            btn.addEventListener("click", function () {

                const pdfPath = this.getAttribute("data-pdf");

                const parentTitle = this.parentElement.querySelector("h3").textContent;





                iframeViewer.src = pdfPath;

                modalTitle.textContent = "Viewing Manual: " + parentTitle;

                pdfModal.style.display = "flex";

            });

        });





        window.closePdfViewer = function () {

            if (pdfModal) {

                pdfModal.style.display = "none";

                if (iframeViewer) iframeViewer.src = "";

            }

        };

    });

    // 2. FAQ Accordion Collapse Toggle Logic

    const accordionHeaders = document.querySelectorAll(".accordion-header");





    accordionHeaders.forEach(header => {

        header.addEventListener("click", function () {

            const item = this.parentElement;

            const isCurrentlyOpen = item.classList.contains("open");





            document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("open"));





            if (!isCurrentlyOpen) {

                item.classList.add("open");

            }

        });

    });

document.addEventListener("DOMContentLoaded", function () {

    // 1. Core Navigation and Tab Switching Logic

    const navLinks = document.querySelectorAll(".nav-link");

    const tabContents = document.querySelectorAll(".tab-content");





    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const targetTab = this.getAttribute("data-tab");

            switchTab(targetTab);

        });

    });





    window.switchTab = function (tabId) {

        navLinks.forEach(l => l.classList.remove("active"));

        tabContents.forEach(c => c.classList.remove("active"));





        const activeLink = document.querySelector(`.nav-link[data-tab="${tabId}"]`);

        const activeContent = document.getElementById(`${tabId}-tab`);





        if (activeLink) activeLink.classList.add("active");

        if (activeContent) activeContent.classList.add("active");





        closePdfViewer();

        window.scrollTo({ top: 0, behavior: 'smooth' });

    };





    // 2. Donate Modal Event Handlers

    const donateModal = document.getElementById("donate-modal");

    const openDonateLinks = document.querySelectorAll(".open-donate, [href='#donate']");

    const closeModalBtn = document.querySelector(".close-modal");

    const closeDonateBtn = document.querySelector(".close-donate-btn");





    // Open donation click mapping

    openDonateLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            if (donateModal) donateModal.style.display = "flex";

        });

    });





    // Close actions

    const hideDonateModal = () => {

        if (donateModal) donateModal.style.display = "none";

    };





    if (closeModalBtn) closeModalBtn.addEventListener("click", hideDonateModal);

    if (closeDonateBtn) closeDonateBtn.addEventListener("click", hideDonateModal);





    // 3. Document Pop-up (Patrika / Manuals) Modals

    const pdfModal = document.getElementById("pdf-popup-modal");

    const viewPdfBtns = document.querySelectorAll(".view-pdf-btn");

    const iframeViewer = document.getElementById("pdf-iframe");

    const modalTitle = document.getElementById("pdf-modal-title");





    viewPdfBtns.forEach(btn => {

        btn.addEventListener("click", function () {

            const pdfPath = this.getAttribute("data-pdf");

            const parentTitle = this.parentElement.querySelector("h3").textContent;





            if (iframeViewer && modalTitle && pdfModal) {

                iframeViewer.src = pdfPath;

                modalTitle.textContent = "Viewing Manual: " + parentTitle;

                pdfModal.style.display = "flex";

            }

        });

    });





    window.closePdfViewer = function () {

        if (pdfModal) {

            pdfModal.style.display = "none";

            if (iframeViewer) iframeViewer.src = "";

        }

    };





    // Global outside window bounds click detection

    window.addEventListener("click", (e) => {

        if (e.target === donateModal) {

            hideDonateModal();

        }

        if (e.target === pdfModal) {

            closePdfViewer();

        }

    });

});

    // 3. Donation Modal Controller

    const modal = document.getElementById("donate-modal");

    const openModalBtns = document.querySelectorAll(".open-donate");

    const closeModalBtn = document.querySelector(".close-modal");

    const presetBtns = document.querySelectorAll(".preset-btn");

    const amountInput = document.querySelector(".custom-amount-input");





    openModalBtns.forEach(btn => {

        btn.addEventListener("click", () => {

            modal.style.display = "flex";

        });

    });





    closeModalBtn.addEventListener("click", () => {

        modal.style.display = "none";

    });





    // 4. Global Window Clicks for Modals

    const pdfModal = document.getElementById("pdf-popup-modal");





    window.addEventListener("click", (e) => {

        if (e.target === modal) {

            modal.style.display = "none";

        }

        if (e.target === pdfModal) {

            closePdfViewer();

        }

    });





    presetBtns.forEach(btn => {

        btn.addEventListener("click", function () {

            presetBtns.forEach(b => b.classList.remove("active"));

            this.classList.add("active");

            const value = this.textContent.replace('₹', '');

            amountInput.value = value;

        });

    });





    // 5. Patrika PDF Floating Pop-up Logic

    const viewPdfBtns = document.querySelectorAll(".view-pdf-btn");

    const iframeViewer = document.getElementById("pdf-iframe");

    const modalTitle = document.getElementById("pdf-modal-title");





    viewPdfBtns.forEach(btn => {

        btn.addEventListener("click", function () {

            const pdfPath = this.getAttribute("data-pdf");

            const parentTitle = this.parentElement.querySelector("h3").textContent;





            iframeViewer.src = pdfPath;

            modalTitle.textContent = "Viewing Manual: " + parentTitle;

            pdfModal.style.display = "flex";

        });

    });





    window.closePdfViewer = function () {

        if (pdfModal && iframeViewer) {

            pdfModal.style.display = "none";

            iframeViewer.src = "";

        }

    }

});