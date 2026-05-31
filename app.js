const grid = document.getElementById("crypto-grid");

function showLoading() {
  grid.innerHTML = `
    <p class="text-gray-400">Carregando criptomoedas...</p>
  `;
}

async function fetchCryptos() {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false",
    );

    const data = await response.json();

    renderCryptos(data);
  } catch (error) {
    grid.innerHTML = `<p class="text-red-400">Erro ao carregar dados.</p>`;
  }
}

function renderCryptos(cryptos) {
  grid.innerHTML = "";

  cryptos.forEach((coin) => {
    const isPositive = coin.price_change_percentage_24h >= 0;

    const card = document.createElement("article");
    card.setAttribute("role", "listitem");

    card.className = `
      p-4 rounded-xl border border-gray-700
      bg-gray-800 shadow-md
      flex flex-col gap-3
    `;

    card.innerHTML = `
      <div class="flex items-center gap-3">
        <img src="${coin.image}" alt="${coin.name}" class="w-8 h-8" width="32" height="32" loading="lazy"/>
        <div>
          <h3 class="font-semibold">${coin.name}</h3>
          <p class="text-gray-400 text-sm">${coin.symbol.toUpperCase()}</p>
        </div>
      </div>

      <div>
        <p class="text-lg font-bold">
          R$ ${coin.current_price.toLocaleString("pt-BR")}
        </p>

        <p class="text-sm font-medium ${
          isPositive ? "text-green-400" : "text-red-400"
        }">
          ${isPositive ? "&#9650;" : "&#9660;"}
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </p>
      </div>
    `;

    grid.appendChild(card);
  });
}

showLoading();
fetchCryptos();
