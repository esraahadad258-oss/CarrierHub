let carriersData = {};

fetch("carriers.json")
  .then((response) => response.json())
  .then((data) => {
    carriersData = data;

    const countrySelect = document.getElementById("country");

    Object.keys(data).forEach((country) => {
      const option = document.createElement("option");
      option.value = country;
      option.textContent = country;
      countrySelect.appendChild(option);
    });

    countrySelect.addEventListener("change", updateCarriers);

    document
      .getElementById("searchBtn")
      .addEventListener("click", showCarrier);
  });

function updateCarriers() {
  const country = document.getElementById("country").value;
  const carrierSelect = document.getElementById("carrier");

  carrierSelect.innerHTML =
    '<option value="">Select Carrier</option>';

  if (!country) return;

  carriersData[country].carriers.forEach((carrier) => {
    const option = document.createElement("option");
    option.value = carrier.id;
    option.textContent = carrier.name;
    carrierSelect.appendChild(option);
  });
}

function showCarrier() {
  const country = document.getElementById("country").value;
  const carrierId = document.getElementById("carrier").value;

  if (!country || !carrierId) return;

  const carrier = carriersData[country].carriers.find(
    (c) => c.id == carrierId
  );

  document.getElementById("result").innerHTML = `
    <div class="card">
      <img src="${carrier.logo}" class="logo" alt="${carrier.name}">
      <h2>${carrier.name}</h2>

      <p><strong>Country:</strong> ${carrier.country}</p>

      <p><strong>Website:</strong>
        <a href="${carrier.website}" target="_blank">
          Visit Website
        </a>
      </p>

      <p><strong>Tracking:</strong>
        ${
          carrier.tracking
            ? `<a href="${carrier.tracking}" target="_blank">Track Shipment</a>`
            : "N/A"
        }
      </p>

      <p><strong>Return Portal:</strong>
        ${
          carrier.returnPortal
            ? `<a href="${carrier.returnPortal}" target="_blank">Open Return Portal</a>`
            : "N/A"
        }
      </p>

      <p><strong>Phone:</strong> ${
        carrier.contact?.phone || "N/A"
      }</p>

      <p><strong>Email:</strong> ${
        carrier.contact?.email || "N/A"
      }</p>
    </div>
  `;
}