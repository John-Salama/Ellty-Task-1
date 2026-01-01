document.addEventListener("DOMContentLoaded", function () {
  const allPagesCheckbox = document.getElementById("allPagesCheckbox");
  const pageCheckboxes = document.querySelectorAll(".page-checkbox");
  const doneButton = document.getElementById("doneButton");

  // Toggle all page checkboxes when "All pages" is clicked
  allPagesCheckbox.addEventListener("change", function () {
    pageCheckboxes.forEach((checkbox) => {
      checkbox.checked = this.checked;
    });
  });

  // Update "All pages" checkbox based on individual selections
  pageCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", updateAllPagesCheckbox);
  });

  function updateAllPagesCheckbox() {
    const allChecked = Array.from(pageCheckboxes).every((cb) => cb.checked);
    allPagesCheckbox.checked = allChecked;
  }

  // Handle Done button click
  doneButton.addEventListener("click", function () {
    const selectedPages = [];

    if (allPagesCheckbox.checked) {
      selectedPages.push("All pages");
    } else {
      pageCheckboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
          selectedPages.push(`Page ${index + 1}`);
        }
      });
    }

    console.log("Selected:", selectedPages.length > 0 ? selectedPages : "None");
  });
});
