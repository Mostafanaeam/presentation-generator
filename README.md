
# Presentation Website Generator (Node.js)


> ⚠️ **Note:** This project is currently under development and may contain some issues or incomplete features.

## 📌 Overview
This project is a **CLI-based Presentation Website Generator** built with **Node.js**.  
It allows you to create a **responsive presentation website** with customizable slides, colors, fonts, and automatic contact/conclusion slides.

The generated site uses **TailwindCSS** for styling and supports **keyboard navigation**:
- `ArrowDown` → Move to the next slide  
- `ArrowUp` → Move to the previous slide  

---

## ⚙️ Features
- Add unlimited slides with **title, content, and image keywords**.
- **Unsplash integration** → automatically fetches relevant background images.
- Fully customizable:
  - Title, client name, subtitle
  - Primary & secondary colors (entered as hex codes)
  - Google Fonts
- **Contact slide** automatically added before conclusion.
- **Fade transition** between slides.
- Output generated in `/dist/index.html`.

---

## 🚀 Usage
### 1. Clone the repo:
```bash
git clone https://github.com/Mostafanaeam/presentation-generator.git
cd presentation-generator
````

### 2. Install dependencies:

```bash
npm install
```

### 3. Run the generator:

```bash
node generator.js
```

### 4. Follow the prompts:

* Enter title, client name, subtitle
* Enter **primary** and **secondary** colors
* Add slides with title, content, and image keywords
* Add contact info (phone + LinkedIn)
* Add a conclusion slide

### 5. Output:

Generated website will be inside:

```
/dist/index.html
```

Open it in any browser and navigate slides with `ArrowUp` / `ArrowDown`.

---

## 📂 Project Structure

```
presentation-generator/
│
├── generator.js     # Main script
├── package.json     # Node.js config
├── /node_modules    # Dependencies
└── /dist            # Generated output
```

---

## 📸 Example

* **Title Slide**: Client title, subtitle, branding colors
* **Content Slide**: Title + Content + Auto-fetched Unsplash image
* **Contact Slide**: Phone + LinkedIn
* **Conclusion Slide**: Thank you / Closing message

---

## 📌 Tech Stack

* **Node.js** (CLI & file generation)
* **Inquirer.js** (Interactive CLI)
* **fs-extra** (File operations)
* **TailwindCSS** (Styling)
* **Unsplash Source API** (Dynamic images)

---

## 🙋 About Me

I’m **Mostafa Abd El-naeam**, a **MEAN Stack Developer, Instructor, and Startup Founder**.
I teach web development and self-development, lead technical teams, and build scalable solutions.

### 🔗 Contact Me

* 📞 Phone: [+201114938410](tel:+201114938410)
* 💼 LinkedIn: [linkedin.com/in/mostafa-naeam](https://www.linkedin.com/in/mostafa-naeam/)
* 📧 Email: [mnaeam10@gmail.com](mailto:mnaeam10@gmail.com)
* 💻 GitHub: [github.com/Mostafanaeam](https://github.com/Mostafanaeam)

