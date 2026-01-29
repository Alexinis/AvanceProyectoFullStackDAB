const API_URL = 'http://localhost:3000/api/guitars';
const token = localStorage.getItem('token');

let guitarIdEditing = null;

// 🚀 Al cargar la página
if (!token) {
  alert('Debes iniciar sesión');
  window.location.href = 'login.html';
}

// 🔁 OBTENER GUITARRAS (GET libre)
async function getGuitars() {
  const res = await fetch(API_URL);
  const guitars = await res.json();

  const container = document.getElementById('guitars');
  container.innerHTML = '';

  guitars.forEach(g => {
    container.innerHTML += `
      <div class="guitar">
        <b>${g.name}</b><br>
        <small>${g.brand}</small><br><br>

        💲 Precio: ${g.price}<br>
        📦 Stock: ${g.stock}

        <div class="actions">
          <button onclick='editGuitar(${JSON.stringify(g)})'>Editar</button>
          <button class="delete" onclick="deleteGuitar('${g._id}')">Eliminar</button>
        </div>
      </div>
    `;
  });
}

// ➕ CREATE
async function addGuitar() {
  const guitar = getFormData();

  await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(guitar)
  });

  clearForm();
  getGuitars();
}

// ✏️ EDITAR
function editGuitar(guitar) {
  document.getElementById('name').value = guitar.name;
  document.getElementById('brand').value = guitar.brand;
  document.getElementById('price').value = guitar.price;
  document.getElementById('stock').value = guitar.stock;

  guitarIdEditing = guitar._id;
}

// 🔄 UPDATE
async function updateGuitar() {
  if (!guitarIdEditing) {
    alert('Selecciona una guitarra');
    return;
  }

  const guitar = getFormData();

  await fetch(`${API_URL}/${guitarIdEditing}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify(guitar)
  });

  guitarIdEditing = null;
  clearForm();
  getGuitars();
}

// ❌ DELETE
async function deleteGuitar(id) {
  if (!confirm('¿Eliminar esta guitarra?')) return;

  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': token
    }
  });

  getGuitars();
}

// 📦 DATOS DEL FORMULARIO
function getFormData() {
  return {
    name: document.getElementById('name').value,
    brand: document.getElementById('brand').value,
    price: Number(document.getElementById('price').value),
    stock: Number(document.getElementById('stock').value)
  };
}

// 🧹 LIMPIAR FORM
function clearForm() {
  document.getElementById('name').value = '';
  document.getElementById('brand').value = '';
  document.getElementById('price').value = '';
  document.getElementById('stock').value = '';
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      window.location.href = 'login.html';
    });
  }
});


// 🚀 INIT
getGuitars();
