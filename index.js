import { readFileSync, writeFileSync } from "fs";

const cv = JSON.parse(readFileSync("./cv.json", "utf-8"));

generate_html("fr", "./fr.html");
generate_html("en", "./en.html");

function generate_html(lang, page_name) {
  const title = lang == "fr" ? "Docteur en automatique" : "Control systems engineer (PhD)";
  const sections = cv.map((section) => add_section(section, lang));

  let html = `
<!DOCTYPE html>
<html lang="${lang}">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Louis CASSANY</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/aaaakshat/cm-web-fonts@latest/fonts.css">
  <link rel="stylesheet" href="./styles.css">
</head>

<body>
  <header class="cv-header">
    <img src="./photo_cv.jpg" alt="Portrait of Louis Cassany" class="cv-photo" />
    <div class="cv-contact">
      <span class="cv-name">Louis CASSANY</span>
      <span class="cv-title text-blue-900">${title}</span>
      <span>4 rue Félix Arnaudin 33470 le Teich</span>
      <span>cassany.louis@gmail.com</span>
      <span>(+33) 6 45 32 03 41</span>
    </div>
  </header>
  <main class="cv-content" id="cv">
    ${sections.join("\n")}
  </main>
</body>

</html>`;

  writeFileSync(page_name, html);
}



function add_section(section, lang) {
  let html = `<section class="cv-section">`;
  html += `<h2 class="cv-section-title">${section.title[lang]}</h2>`;

  for (const item of section.items) {
    html += `<article class="cv-item">`;
    if (item.date || item.title)
      html += `<div class="cv-item-heading">
                <h3 class="cv-item-title text-blue-900">${item.title[lang]}</h3>
                ${item.date ? `<span class="cv-item-date">${item.date[lang]}</span>` : ""}
              </div>`;
    if (item.location) html += `<div class="cv-item-location">${item.location[lang]}</div>`;
    if (item.subtitle) html += `<div class="cv-item-subtitle">${item.subtitle[lang]}</div>`;
    if (item.list) {
      html += `<ul class="cv-item-list marker:text-blue-900">`;
      for (const listItem of item.list[lang]) {
        html += `<li>${listItem}</li>`;
      }
      html += `</ul>`;
    }
    html += "</article>";
  }
  html += `</section>`;

  return html;
}
