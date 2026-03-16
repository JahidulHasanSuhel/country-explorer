console.log("Country Explorer App");

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const loader = document.getElementById("loader");
const error = document.getElementById("error");
const countryDetails = document.getElementById("countryDetails");

searchBtn.addEventListener("click", async () => {
  const country = searchInput.value.trim();

  if (!country) return;

  await fetchCountry(country);
});

async function fetchCountry(name) {
  loader.classList.remove("hidden");
  error.classList.add("hidden");

  countryDetails.innerHTML = "";

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${name}?fullText=true`,
    );
    const data = await response.json();

    const country = data[0];

    if (!country) {
      throw new Error(`Invalid Country Name`);
    }
    

    countryDetails.innerHTML = `
            <div class="p-4 border rounded shadow">
                <img src="${country.flags.svg}" alt="flag" class="w-32 mb-2" />
                
            </div>
        `;

  } catch (err) {
    error.classList.remove("hidden");
    error.textContent = err.message || "Failed to load the country information";
    console.error(err);
  } finally {
    loader.classList.add("hidden");
  }
}