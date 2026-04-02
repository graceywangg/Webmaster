// Simple resource filtering for directory page
function filterResources() {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const filterText = searchInput ? searchInput.value.toLowerCase() : '';
  const filterCategory = categoryFilter ? categoryFilter.value : '';

  const filtered = resources.filter(res => {
    const matchesText =
      res.name.toLowerCase().includes(filterText) ||
      res.description.toLowerCase().includes(filterText) ||
      res.contact.toLowerCase().includes(filterText);
    const matchesCategory = filterCategory === '' || res.category === filterCategory;
    return matchesText && matchesCategory;
  });

  displayResources(filtered);
}

// Display resources - used on directory page
function displayResources(list) {
  const container = document.getElementById('resourceList');
  if (!container) return;
  container.innerHTML = '';
  if (list.length === 0) {
    container.innerHTML = '<p>No resources found.</p>';
    return;
  }
  list.forEach(res => {
    const div = document.createElement('div');
    div.className = 'resource-item';
    div.tabIndex = 0;
    div.innerHTML = `
      <h3>${res.name}</h3>
      <p><strong>Category:</strong> ${res.category}</p>
      <p>${res.description}</p>
      <p><strong>Contact:</strong> ${res.contact}</p>
      ${res.address ? `<p><strong>Address:</strong> ${res.address}</p>` : ''}
      ${res.hours ? `<p><strong>Hours:</strong> ${res.hours}</p>` : ''}
    `;
    container.appendChild(div);
  });
}

// Initial call to populate on directory page load
document.addEventListener('DOMContentLoaded', () => {
  if (typeof resources !== 'undefined') displayResources(resources);
});

// Form submission handling (does NOT send data anywhere)
function submitResource(event) {
  event.preventDefault();

  // Collect form data
  const name = document.getElementById('name').value.trim();
  const category = document.getElementById('category').value;
  const description = document.getElementById('description').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const address = document.getElementById('address').value.trim();
  const hours = document.getElementById('hours').value.trim();

  // Basic validation
  if (!name || !category || !description || !contact) {
    alert('Please fill in all required fields.');
    return;
  }

  // Here you would typically send this data to a server API.
  // Since this is a static site, we just show a confirmation message.

  const message = `Thanks for submitting "${name}". Your resource will be reviewed before being added.`;
  const formMessage = document.getElementById('formMessage');
  formMessage.textContent = message;

  // Optionally clear the form:
  document.getElementById('resourceForm').reset();
}

document.getElementById('backBtn').addEventListener('click', () => {
  window.history.back(); // Goes back to directory
});

// Make emails and phones clickable
const contactElem = document.getElementById('contactInfo');
let contactHTML = contactElem.innerHTML;

// Replace email addresses with mailto links
contactHTML = contactHTML.replace(
  /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
  '<a href="mailto:$1">$1</a>'
);

// Replace phone numbers with tel links
contactHTML = contactHTML.replace(
  /(\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4})/g,
  '<a href="tel:$1">$1</a>'
);

contactElem.innerHTML = contactHTML;

// Click resource → go to resource.html
resourceCards.forEach(card => {
  card.addEventListener('click', () => {
    const params = new URLSearchParams({
      name: card.dataset.name,
      contact: card.dataset.contact,
      desc: card.dataset.desc,
      img: card.dataset.img || "" // optional
    });
    window.location.href = `resource.html?${params.toString()}`;
  });
});


