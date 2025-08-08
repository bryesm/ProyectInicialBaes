const IPV6 = '::1';
const API_TOKEN = 'BAES';
const url = `http://[${IPV6}]:5000/datos?token=${API_TOKEN}`;

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("ipv6url").innerText = url.replace('/datos?token=' + API_TOKEN, '');
});

function cargarDatos() {
  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('Token incorrecto o API no accesible');
      return response.json();
    })
    .then(data => {
      const tbody = document.querySelector("#tabla tbody");
      tbody.innerHTML = "";
      data.forEach((dato, i) => {
        const fila = `<tr>
          <td>${i + 1}</td>
          <td>${dato.distancia_cm !== null ? dato.distancia_cm.toFixed(2) : 'Fuera de rango'}</td>
          <td>${dato.timestamp || ''}</td>
        </tr>`;
        tbody.innerHTML += fila;
      });
    })
    .catch(err => {
      const tbody = document.querySelector("#tabla tbody");
      tbody.innerHTML = `<tr><td colspan="3" style="color:red;">${err.message}</td></tr>`;
    });
}

cargarDatos();
setInterval(cargarDatos, 4000);
