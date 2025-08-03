
//Navigation Loader & Active Highlight
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".test2");
  const currentPage = window.location.pathname.split("/").pop();
  const loading = document.getElementById('overlay');
  const navbar = document.querySelector('.navbar');
  let lastScrollY = window.scrollY;

  // Highlight current active page
  buttons.forEach((btn) => {
    const href = btn.getAttribute("data-href");
    if (href === currentPage || (href === "index.html" && currentPage === "")) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      loading.style.display = "flex";
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        window.location.href = href;
      }, 2000);
    });
  });

  // Hide navbar on scroll down, show on scroll up
  window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY) {
      navbar.classList.add('hide');
    } else {
      navbar.classList.remove('hide');
    }
    lastScrollY = window.scrollY;
  });
  document.addEventListener('mousemove', (e) => {
    if (e.clientY < 50) {
      navbar.classList.remove('hide');
    }
  });

  // Loader overlay hide/show
  window.addEventListener('beforeunload', () => {
    if (loading) {
      loading.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  });
  window.addEventListener('pageshow', () => {
    if (loading) {
      loading.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });


  //  Incident/Article List
  const incidentList = document.getElementById('incidentList');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const loadExternalBtn = document.getElementById('loadExternalBtn');
  const modal = document.getElementById('incidentModal');
  const closeModal = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDetails = document.getElementById('modalDetails');

  // Example initial array
  let incidents = [
    {
      id: 101,
      title: "Data Breach at Tech Firm",
      category: "Technology",
      date: "2025-08-01",
      summary: "Sensitive user data was exposed due to a misconfigured server.",
      details: "A cloud server was left unsecured, exposing user emails and passwords. The company has notified affected users and is working to improve security."
    },
    {
      id: 102,
      title: "Government Website Defaced",
      category: "Government",
      date: "2025-07-30",
      summary: "A government portal was defaced by hacktivists.",
      details: "The attackers replaced the homepage with a political message. Authorities are investigating the breach and restoring the site."
    }
  ];
  let externalLoaded = false;

  // Render incident list
  function renderIncidents(list) {
    incidentList.innerHTML = '';
    if (!list.length) {
      incidentList.innerHTML = '<li class="no-results">No incidents found.</li>';
      return;
    }
    list.forEach(item => {
      const li = document.createElement('li');
      li.className = 'incident-item';
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      li.setAttribute('aria-label', `View details for ${item.title}`);
      li.innerHTML = `
        <div class="incident-title">${item.title}</div>
        <div class="incident-meta">${item.category} | ${new Date(item.date).toLocaleDateString()}</div>
        <div class="incident-summary">${item.summary}</div>
      `;
      li.addEventListener('click', () => showIncidentModal(item));
      li.addEventListener('keypress', (e) => { if (e.key === 'Enter') showIncidentModal(item); });
      incidentList.appendChild(li);
    });
  }

  // Modal for details
  function showIncidentModal(item) {
    modalTitle.textContent = item.title;
    modalDetails.textContent = item.details;
    modal.style.display = 'block';
    setTimeout(() => { modal.querySelector('.modal-content').classList.add('show'); }, 10);
  }
  function hideIncidentModal() {
    modal.style.display = 'none';
    modal.querySelector('.modal-content').classList.remove('show');
  }
  if (closeModal) {
    closeModal.addEventListener('click', hideIncidentModal);
    closeModal.addEventListener('keypress', (e) => { if (e.key === 'Enter') hideIncidentModal(); });
  }
  window.addEventListener('click', (e) => {
    if (e.target === modal) hideIncidentModal();
  });

  // Filtering and sorting
  function filterAndSort() {
    let filtered = incidents.filter(item => {
      const q = searchInput.value.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
    switch (sortSelect.value) {
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
      case 'title-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'title-desc':
        filtered.sort((a, b) => b.title.localeCompare(a.title)); break;
    }
    renderIncidents(filtered);
  }
  if (searchInput && sortSelect) {
    searchInput.addEventListener('input', filterAndSort);
    sortSelect.addEventListener('change', filterAndSort);
  }

  // AJAX: Load external incidents from JSON
  if (loadExternalBtn) {
    loadExternalBtn.addEventListener('click', () => {
      if (externalLoaded) return;
      fetch('incidents.json')
        .then(res => res.json())
        .then(data => {
          incidents = incidents.concat(data);
          externalLoaded = true;
          filterAndSort();
          loadExternalBtn.disabled = true;
          loadExternalBtn.textContent = 'Loaded!';
        })
        .catch(() => {
          loadExternalBtn.textContent = 'Failed to load';
        });
    });
  }

  // Initial render
  if (incidentList) filterAndSort();

  // Contact Form Validation & Feedback
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      // Name
      const name = document.getElementById('name');
      const nameError = document.getElementById('nameError');
      if (!name.value.trim()) {
        nameError.textContent = 'Name is required.';
        valid = false;
      } else {
        nameError.textContent = '';
      }
      // Email
      const email = document.getElementById('email');
      const emailError = document.getElementById('emailError');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        emailError.textContent = 'Email is required.';
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = 'Enter a valid email address.';
        valid = false;
      } else {
        emailError.textContent = '';
      }
      // Message
      const message = document.getElementById('message');
      const messageError = document.getElementById('messageError');
      if (!message.value.trim()) {
        messageError.textContent = 'Message is required.';
        valid = false;
      } else {
        messageError.textContent = '';
      }
      // Success
      const formSuccess = document.getElementById('formSuccess');
      if (valid) {
        formSuccess.textContent = 'Thank you! Your message has been sent.';
        contactForm.reset();
        setTimeout(() => { formSuccess.textContent = ''; }, 4000);
      } else {
        formSuccess.textContent = '';
      }
    });
  }

  // Button Animation & Visual Feedback 
  document.querySelectorAll('button, .test2').forEach(btn => {
    btn.addEventListener('mousedown', () => btn.classList.add('pressed'));
    btn.addEventListener('mouseup', () => btn.classList.remove('pressed'));
    btn.addEventListener('mouseleave', () => btn.classList.remove('pressed'));
  });

});
