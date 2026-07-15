let carrierData = {};

const countrySelect = document.getElementById("country");
const carrierSelect = document.getElementById("carrier");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

fetch("carriers.json")
  .then(response => response.json())
  .then(data => {
    carrierData = data;

    Object.keys(carrierData).forEach(country => {
      const option = document.createElement("option");
      option.value = country;
      option.textContent = country;
      countrySelect.appendChild(option);
    });
  })
  .catch(error => {
    console.error("Error loading JSON:", error);
  });

countrySelect.addEventListener("change", () => {

  carrierSelect.innerHTML =
    '<option value="">Select Carrier</option>';

  result.innerHTML = "";

  const selectedCountry = countrySelect.value;

  if (!selectedCountry) return;

  carrierData[selectedCountry].carriers.forEach(carrier => {

    const option = document.createElement("option");

    option.value = carrier.id;

    option.textContent = carrier.name;

    carrierSelect.appendChild(option);

  });

});

searchBtn.addEventListener("click", () => {

  const country = countrySelect.value;
  const carrierId = Number(carrierSelect.value);

  if (!country || !carrierId) {

    result.innerHTML =
      "<p>Please select a country and carrier.</p>";

    return;

  }

  const carrier = carrierData[country].carriers.find(
    c => c.id === carrierId
  );

  if (!carrier) {

    result.innerHTML = "<p>Carrier not found.</p>";

    return;

  }

  result.innerHTML = `

<div class="card">

    <img src="${carrier.logo}" class="logo" alt="${carrier.name}">

    <h2>${carrier.name}</h2>

    <p><strong>Country:</strong> ${carrier.country}</p>

    <p><strong>Phone:</strong> ${carrier.contact.phone || "N/A"}</p>

    <p><strong>Email:</strong> ${carrier.contact.email || "N/A"}</p>

    <p><strong>Website:</strong>
      <a href="${carrier.website}" target="_blank">
        Open Website
      </a>
    </p>

    <p><strong>Tracking:</strong>
      <a href="${carrier.tracking}" target="_blank">
        Track Shipment
      </a>
    </p>

    <p><strong>Return Portal:</strong>
      ${
        carrier.returnPortal
          ? `<a href="${carrier.returnPortal}" target="_blank">Open Return Portal</a>`
          : "N/A"
      }
    </p>

    <p><strong>Status:</strong> ${carrier.status}</p>

    <p><strong>Verified:</strong> ${
      carrier.verified ? "✅ Yes" : "❌ No"
    }</p>

    <p><strong>Priority:</strong> ${carrier.priority}</p>

    <p><strong>Last Updated:</strong> ${
      carrier.lastUpdated || "N/A"
    }</p>

    <p><strong>Notes:</strong> ${carrier.notes}</p>

</div>

`;

});