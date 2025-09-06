// This script runs on Amazon pages to hide specific product listings.
// It uses a MutationObserver to ensure that items loaded dynamically
// are also removed.

// CSS selectors for the elements to be removed.
// These selectors are based on typical Amazon HTML structure, but may
// need to be updated if Amazon changes its website code.
const selectors = [
  // Selector for sponsored/promoted items.
  // This looks for an element with the "data-cel-widget" attribute that
  // contains a span with the text "Sponsored".
  'div[data-cel-widget] .s-label-popover-hover span.a-badge-label-inner:contains("Sponsored")',

  // A more general selector for sponsored products on search pages.
  // This one looks for a specific class that often appears on sponsored listings.
  '[data-asin][data-component-type="s-search-result"].s-result-item .s-label-popover-hover',
  
  // Selector for Amazon Basics items.
  // This targets a specific product listing container and looks for the
  // brand name "Amazon Basics" within the title or a related element.
  '[data-asin] .s-result-item h2 span:contains("Amazon Basics")',
  '[data-asin] .a-size-base-plus .a-text-bold:contains("Amazon Basics")'
];

/**
 * Removes elements from the DOM that match a given selector.
 * @param {string} selector - The CSS selector for the elements to remove.
 */
function removeElements(selector) {
  try {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      try {
        // Find the closest ancestor that represents a single product listing.
        // The [data-cel-widget] attribute is a reliable way to find the
        // container of a product listing on Amazon.
        const productListing = el.closest('[data-cel-widget]');
        if (productListing) {
          productListing.remove();
          console.log("Removed an item based on selector:", selector);
        }
      } catch (e) {
        console.error("Failed to remove a specific element:", el, e);
      }
    });
  } catch (e) {
    console.error("Failed to remove elements for selector:", selector, e);
  }
}

/**
 * Observes changes in the DOM and removes unwanted elements.
 */
function observeDOM() {
  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      if (mutation.type === 'childList') {
        selectors.forEach(selector => removeElements(selector));
      }
    });
  });

  // Start observing the body for changes in the child list and subtree.
  observer.observe(document.body, { childList: true, subtree: true });
}

// Run the function once on page load to catch initial items.
document.addEventListener('DOMContentLoaded', () => {
  selectors.forEach(selector => removeElements(selector));
});

// Start observing the DOM to handle dynamically loaded content.
observeDOM();
