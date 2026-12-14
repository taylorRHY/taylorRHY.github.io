
(function () {
  function initNavigationDropdown() {
    var items = document.querySelectorAll(
      ".masthead__menu-item--dropdown"
    );

    if (!items.length) return;

    var selector = ".masthead__dropdown";
    var triggerSelector = ".masthead__dropdown-trigger";

    function closeAll(except) {
      items.forEach(function (item) {
        var details = item.querySelector(selector);

        if (details && details !== except) {
          details.open = false;
        }
      });
    }

    function getItem(target) {
      if (target && target.nodeType !== 1) {
        target = target.parentElement;
      }

      return target && target.closest
        ? target.closest(".masthead__menu-item--dropdown")
        : null;
    }

    // Desktop: open on mouse hover.
    items.forEach(function (item) {
      item.addEventListener("mouseenter", function () {
        var details = item.querySelector(selector);
        if (!details) return;

        closeAll(details);
        details.open = true;
      });

      // Close only after leaving the entire menu item.
      item.addEventListener("mouseleave", function () {
        var details = item.querySelector(selector);
        if (details) details.open = false;
      });
    });

    // Click handling: toggle on touch, close on outside click.
    document.addEventListener("click", function (event) {
      var target = event.target;

      if (target && target.nodeType !== 1) {
        target = target.parentElement;
      }

      var trigger = target && target.closest
        ? target.closest(triggerSelector)
        : null;

      if (trigger) {
        event.preventDefault();

        var details = trigger.closest(selector);
        var item = getItem(trigger);

        if (!details) return;

        // Do not close a menu that is already open due to mouse hover.
        var isHovered = item && item.matches(":hover");

        if (details.open && isHovered) {
          return;
        }

        var shouldOpen = !details.open;
        closeAll(details);
        details.open = shouldOpen;

        return;
      }

      // Any click outside the dropdown navigation closes all menus.
      if (!getItem(target)) {
        closeAll();
      }
    }, true);

    // Escape closes all menus.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAll();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initNavigationDropdown
    );
  } else {
    initNavigationDropdown();
  }
})();
