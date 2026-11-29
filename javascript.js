let weather = prompt(
  "Choose a weather :  \n 1) Summer \n 2) Winter \n 3) Autumn \n 4) Spring \n \n type season name . ",
)?.toLowerCase().trim();
if (weather === "summer") {
  document.write(`
     <div class="summer-card card" style="background-color: #fffde7">
      <div class="seasoncard">
        <div class="summer">
          <span class="badge">☀️ Sunny Vibes</span>
          <img src="./assest/images/summerimgg.jpg" alt="summer" />
        </div>
        <div class="content">
          <h3>Summer Season</h3>
          <p>
            Bright sunny days, cool iced drinks, sweet mangoes, and golden beach
            sunsets.
          </p>
          <div class="card-footer">
            <span class="temp">32°C • Warm</span>
            <button
              class="btn"
              onclick="
                alert(
                  '☀️ Summer Vibes:\\nBest Months: May - August\\nFavorites: Mangoes, Cold Drinks & Beach Trips!'
                )
              "
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
    `);
} else if (weather === "winter") {
  document.write(`
     <div class="winter-card card" style="background-color: #E3F2FD;">
      <div class="seasoncard">
        <div class="winter">
        <span class="badge">❄️ Cozy Days</span>
        <img src="./assest/images/wiinterimg.jpg" alt="winter" />
      </div>
      <div class="content">
        <h3>Winter Season</h3>
        <p>
          Soft warm sweaters, hot cups of coffee, foggy mornings, and cozy
          blanket nights.
        </p>
        <div class="card-footer">
          <span class="temp">10°C • Chilly</span>
         <button class="btn" onclick="alert('❄️ Winter Vibes:\\nBest Months: Dec - Feb\\nFavorites: Hot Coffee, Cozy Blankets & Bonfires!')">Explore</button>

        </div>
      </div>
      </div>
    </div>
    `);
} else if (weather === "autumn") {
  document.write(`
            <div class="autumn-card card" style="background-color: #ffe0b2">
      <div class="seasoncard">
        <div class="autumn">
          <span class="badge">🍂 Golden Fall</span>
          <img src="./assest/images/autumnimg.jpg" alt="autumn" />
        </div>
        <div class="content">
          <h3>Autumn Season</h3>
          <p>
            Crisp evening breeze, falling orange leaves, warm cinnamon vibes,
            and calm skies.
          </p>
          <div class="card-footer">
            <span class="temp">20°C • Breezy</span>
            <button
              class="btn"
              onclick="alert('🍂 Autumn Vibes:\\nBest Months: Sept - Nov\\nFavorites: Golden Leaves, Cool Breeze & Warm Tea!')"
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
    `);
} else if (weather === "spring") {
  document.write(`
    <div class="spring-card card" style="background-color: #fce4ec">
      <div class="seasoncard">
        <div class="spring">
          <span class="badge">🌸 Blooming</span>
          <img src="./assest/images/springimg.jpg" alt="spring" />
        </div>
        <div class="content">
          <h3>Spring Season</h3>
          <p>
            Colorful blooming flowers, fresh green gardens, butterflies, and
            sweet pleasant air.
          </p>
          <div class="card-footer">
            <span class="temp">24°C • Fresh</span>
            <button
              class="btn"
              onclick="
                alert(
                  '🌸 Spring Vibes:\\nBest Months: March - April\\nFavorites: Blooming Flowers, Gardens & Pleasant Weather!'
                )
              "
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
    `);
} else {
  document.write(`
       <div class="error-card card" style="background-color:#f3e5f5">
      <div class="seasoncard">
        <div class="error-box">
          <span class="badge">❓ Oops!</span>
          <img src="./assest/images/cloudimg.jpg" alt="cloud" />
        </div>
        <div class="content">
          <h3>Season Not Found</h3>
          <p>
             Looks like that season doesn't exist! Please try Summer, Winter,
            Autumn, or Spring.
          </p>
          <div class="card-footer">
            <button class="btn" onclick="location.reload()">Try Again</button>

          </div>
        </div>
      </div>
    </div>
     `);
}
