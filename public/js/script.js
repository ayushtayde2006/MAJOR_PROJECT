(() => {
    const forms = document.querySelectorAll(".needs-validation");

    Array.from(forms).forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add("was-validated");
        });
    });

    const deleteForms = document.querySelectorAll(".delete-form");
    deleteForms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            const confirmed = window.confirm("Delete this listing? This cannot be undone.");
            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    const taxSwitch = document.getElementById("taxSwitch");
    if (taxSwitch) {
        taxSwitch.addEventListener("change", () => {
            const taxInfos = document.querySelectorAll(".tax-info");
            taxInfos.forEach((info) => {
                info.style.display = taxSwitch.checked ? "inline" : "none";
            });
        });
    }
})();
