/**
 * Syncs billing switch state with `.pricing--yearly` and `data-billing` on the section.
 * Keeps `aria-checked` and DOM attributes aligned for a11y and analytics hooks.
 */
(function () {
  var section = document.querySelector(".pricing");
  var toggle = document.getElementById("billing-switch");
  if (!section || !toggle) return;

  function setYearly(yearly) {
    toggle.setAttribute("aria-checked", String(yearly));
    section.classList.toggle("pricing--yearly", yearly);
    section.dataset.billing = yearly ? "yearly" : "monthly";
  }

  function togglePeriod() {
    setYearly(toggle.getAttribute("aria-checked") !== "true");
  }

  toggle.addEventListener("click", togglePeriod);

  /* Space: prevent scroll + rely on keydown-only toggle (no duplicate click). Enter: native click. */
  toggle.addEventListener("keydown", function (e) {
    if (e.key !== " ") return;
    e.preventDefault();
    togglePeriod();
  });

  setYearly(toggle.getAttribute("aria-checked") === "true");
})();
