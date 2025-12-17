document.addEventListener("DOMContentLoaded", () => {

  const itemsPerPage = 2;
  const allItems = Array.from(document.querySelectorAll(".mi-item"));
  let items = [...allItems];
  const pagination = document.getElementById("pagination");
  let currentPage = 1;

  // ✅ FILTRAR TARJETAS
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const category = btn.dataset.filter;

      if (category === "home") {
        items = [...allItems];
      } else {
        items = allItems.filter(item => item.dataset.category === category);
      }

      createPagination();
      showPage(1);
    });
  });

  // ✅ MOSTRAR PÁGINA
  function showPage(page) {
    currentPage = page;

    // Ocultar todas
    allItems.forEach(item => item.style.display = "none");

    // Mostrar solo las de la página actual
    items.forEach((item, index) => {
      if (index >= (page - 1) * itemsPerPage && index < page * itemsPerPage) {
        item.style.display = "block";
      }
    });

    const buttons = pagination.querySelectorAll(".page-item");
    buttons.forEach(btn => btn.classList.remove("active"));
    if (buttons[page]) buttons[page].classList.add("active");
  }

  // ✅ CREAR PAGINACIÓN
  function createPagination() {
    pagination.innerHTML = "";

    const totalPages = Math.ceil(items.length / itemsPerPage);
    if (totalPages === 0) return;

    // Prev
    const prev = document.createElement("li");
    prev.className = "page-item";
    prev.innerHTML = `<a class="page-link" href="#">&laquo;</a>`;
    prev.onclick = e => {
      e.preventDefault();
      if (currentPage > 1) showPage(currentPage - 1);
    };
    pagination.appendChild(prev);

    // Numbers
    for (let i = 1; i <= totalPages; i++) {
      const li = document.createElement("li");
      li.className = "page-item";
      li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      li.onclick = e => {
        e.preventDefault();
        showPage(i);
      };
      pagination.appendChild(li);
    }

    // Next
    const next = document.createElement("li");
    next.className = "page-item";
    next.innerHTML = `<a class="page-link" href="#">&raquo;</a>`;
    next.onclick = e => {
      e.preventDefault();
      if (currentPage < totalPages) showPage(currentPage + 1);
    };
    pagination.appendChild(next);
  }

  // ✅ Inicial
  createPagination();
  showPage(1);

});
