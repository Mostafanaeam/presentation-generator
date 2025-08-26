const inquirer = require("inquirer");
const fs = require("fs-extra");
const path = require("path");

async function main() {
  console.log("=== Presentation Website Generator (Node.js) ===");

  // === Collect meta data ===
  const meta = await inquirer.prompt([
    { type: "input", name: "title", message: "Enter the main slide title:" },
    { type: "input", name: "client", message: "Enter the client's name:" },
    { type: "input", name: "subtitle", message: "Enter a short subtitle:" },
    { type: "input", name: "primaryColor", message: "Enter primary color (hex, e.g. #4F46E5):" },
    { type: "input", name: "secondaryColor", message: "Enter secondary color (hex):" },
    { type: "input", name: "font", message: "Google Font option (e.g. Inter, Poppins). Leave empty for default:" },
  ]);

  const slides = [];

  // === Slide creation loop ===
  while (true) {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Do you want to add a slide, add conclusion, or finish?",
        choices: ["Add slide", "Add conclusion and finish"],
      },
    ]);

    if (action === "Add slide") {
      const s = await inquirer.prompt([
        { type: "input", name: "title", message: "Slide title:" },
        { type: "input", name: "content", message: "Slide content (short text):" },
        { type: "input", name: "keywords", message: "Keywords for image (comma separated):" },
      ]);
      slides.push({ ...s, type: "normal" });
    } else {
      // add contact info slide before conclusion
      const contact = await inquirer.prompt([
        { type: "input", name: "phone", message: "Enter your phone number for contact slide:" },
        { type: "input", name: "linkedin", message: "Enter your LinkedIn URL for contact slide:" },
      ]);
      slides.push({ type: "contact", ...contact });

      const conclusion = await inquirer.prompt([
        { type: "input", name: "title", message: "Conclusion title:" },
        { type: "input", name: "content", message: "Conclusion content:" },
      ]);
      slides.push({ ...conclusion, type: "conclusion" });
      break;
    }
  }

  // === Generate HTML ===
  const fontLink = meta.font
    ? `<link href="https://fonts.googleapis.com/css2?family=${meta.font.replace(
        /\s+/g,
        "+"
      )}:wght@400;600;700&display=swap" rel="stylesheet">`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${meta.title} - ${meta.client}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  ${fontLink}
  <style>
    body { font-family: ${meta.font || "sans-serif"}; }
    .slide { height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
    .fade-enter { opacity: 0; transition: opacity 0.8s ease-in-out; }
    .fade-enter-active { opacity: 1; }
  </style>
</head>
<body class="bg-white text-gray-900 overflow-hidden">
  <div id="slides">
    <section class="slide bg-[${meta.primaryColor}] text-white">
      <h1 class="text-5xl font-bold mb-4">${meta.title}</h1>
      <h2 class="text-2xl mb-2">Presented by ${meta.client}</h2>
      <p class="text-lg">${meta.subtitle}</p>
    </section>

    ${slides
      .map((s) => {
        if (s.type === "normal") {
          return `
          <section class="slide bg-[${meta.secondaryColor}] text-white px-6">
            <h2 class="text-4xl font-bold mb-4">${s.title}</h2>
            <p class="text-lg whitespace-pre-line text-center max-w-3xl">${s.content}</p>
            <img src="https://source.unsplash.com/1200x600/?${encodeURIComponent(
              s.keywords || s.title
            )}" alt="${s.title}" class="mt-6 rounded-xl shadow-lg max-w-3xl">
          </section>`;
        } else if (s.type === "contact") {
          return `
          <section class="slide bg-[${meta.primaryColor}] text-white">
            <h2 class="text-4xl font-bold mb-4">Contact</h2>
            <p class="text-lg">Phone: ${s.phone}</p>
            <p class="text-lg">LinkedIn: <a href="${s.linkedin}" class="underline">${s.linkedin}</a></p>
          </section>`;
        } else if (s.type === "conclusion") {
          return `
          <section class="slide bg-[${meta.secondaryColor}] text-white">
            <h2 class="text-4xl font-bold mb-4">${s.title}</h2>
            <p class="text-lg">${s.content}</p>
          </section>`;
        }
      })
      .join("\n")}
  </div>

  <script>
    const slides = document.querySelectorAll(".slide");
    let current = 0;

    function showSlide(index) {
      slides.forEach((s, i) => {
        s.style.display = i === index ? "flex" : "none";
        s.classList.remove("fade-enter", "fade-enter-active");
      });
      slides[index].classList.add("fade-enter");
      setTimeout(() => slides[index].classList.add("fade-enter-active"), 10);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        current = (current + 1) % slides.length;
        showSlide(current);
      } else if (e.key === "ArrowUp") {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
      }
    });

    showSlide(0);
  </script>
</body>
</html>`;

  const outDir = path.join(process.cwd(), "dist");
  await fs.ensureDir(outDir);
  await fs.writeFile(path.join(outDir, "index.html"), html, "utf8");

  console.log("✅ Presentation website generated in dist/index.html");
}

main().catch((err) => console.error(err));
