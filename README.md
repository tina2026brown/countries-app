# Countries App — Frontend - Instructions

## 👋 Welcome!

Your challenge is to build a website with React.js that displays information about countries around the world, styled like the [Figma designs](https://www.figma.com/design/YuEMNteoQic0h6RRiYprpV/Countries-API-Project?node-id=0-1).

Here's what the finished React app will look like in the browser: [https://countries-app-version-1.netlify.app/](https://countries-app-version-1.netlify.app/)

<img width="1471" height="921" alt="Example of what the Countries App frontend should look like" src="https://github.com/user-attachments/assets/9bffadac-6f85-4755-bbb9-4b297dd05cc0" />


## 🎯 Requirements

You'll build a mobile-responsive React app that:

- Is styled according to the provided [Figma designs](https://www.figma.com/design/YuEMNteoQic0h6RRiYprpV/Countries-API-Project?node-id=0-1)
- Uses `react-router` to navigate between the Home and Guestbook pages
- Displays country data from the `localData.json` file

**User stories:**

- As a user, when I view the Home page, I can see countries with their flag, name, population, capital, and region
- As a user, when I view the Guestbook page, I can submit the Guestbook form with my name, email, country, and message and the guest data is logged to the console

## 🔗 Resources

- **Designs:** You will need to use this [Figma file](https://www.figma.com/design/YuEMNteoQic0h6RRiYprpV/Countries-API-Project?node-id=0-1) for the designs
- **Style Guide:** Refer to the `style-guide.md` file for info about the color palette, fonts, and layout
- **Local Countries Data:** You will use the `localData.json` file as backup country data when the API isn't working
- **Feeling stuck with React?** A solid grasp of the core concepts is key to building this project. If you need to brush up, try working through the [React Tic-Tac-Toe tutorial](https://react.dev/learn/tutorial-tic-tac-toe).

## 📝 Tips for building your project

1. **Pseudo-code before you write any code!** Use the `pseudo-code.txt` file in this folder to plan out how you'll tackle each part of the project.
2. **Work on one feature at a time.** Finish one feature first before you move onto the next thing. Test as you go, routinely checking your site in the browser and making sure there are no errors before moving on.
3. **Comment your code generously — Future You will thank you.** You'll keep building on this project in the Backend course, so help yourself out by writing clear, helpful comments that explain what your code is doing.
4. **Clean up your code as you go**. Rename confusing variables, remove unused code, and organize your logic. Your code should read like a newspaper: clear, easy to follow, and understandable at a glance.

## 📖 Pages & Routes

You will use `react-router` to set up the Routes for 2 pages:
- Home page
- Guestbook page

Your `App.jsx` file should also render a header with two links:

<img width="1434" height="127" alt="Header of Countries App" src="https://github.com/user-attachments/assets/6cdd4a34-4f8f-49a6-8ebe-aa510366577a" />

- When the user clicks on "Where in the world?", they should be routed to the Home page
- When the user clicks on "Guestbook", they should be routed to the Guestbook page

## ⚙️ Components

At the very least, your project should have these components:

- **`CountryCard`** — displays data for a single country, plus a ❤️ button with the country's heart count
- **`CountryCardContainer`** — receives the list of countries and renders one `CountryCard` for each country
- **`Form`** — the Guestbook form

<img width="415" height="555" alt="CountryCard component which displays data for a single country" src="https://github.com/user-attachments/assets/ae74382a-9285-44d5-b30d-0bae9280d080" />

---

# 🚀 Roadmap: Step-by-step guide to building your project

## Part 1: Build the UI

### ⚙️ Fork & Clone the Github repo

1. Fork the [countries-app repo](https://github.com/ac-backend/countries-app). Use this [fork and clone guide](https://docs.google.com/document/d/18jxCUA0bebCyYaIHy8aaKMgOQH4w5-b-iCGDWpV4K4M/edit?tab=t.55gk3qetux2a#heading=h.wbbot8ebr58a) to help you.
2. Open up the Terminal on your computer.
3. Clone your forked `countries-app` Github repo into your `dev` folder.
4. Open your `countries-app` folder in VS Code.

---

### ⚙️ Review your starter files

Your `countries-app` folder is a **blank React project** that's been lightly customized for you. It's basically what you'd get from creating a new React project with Vite — but we've cleaned up the boilerplate and added a few extra files.

Before writing any code, take a few minutes to explore what's already there. Knowing your starting point will help you feel confident as you build. Pay special attention to these files:

1. `localData.json` — Contains the array of country objects you'll display on the Home page
2. `style-guide.md` — The colors, fonts, and screen sizes for your design
3. `package.json` — Lists your dependencies (the tools your app needs) and project info
4. `.gitignore` — Tells Git which files and folders _not_ to track (to keep certain data private)
5. `.env.example` — A template for storing your API key. You'll use this in Part 2.
6. `vite.config.js` and `public/_redirects` — Settings that let your app talk to the instructor's backend. You'll use these in Part 2.
7. 📂 `src` — The heart of your app — this is where all your React code will live!

🧠 If you're curious about what each of these files does (and why they matter), check out the [Demystifying Vite & React Folder Structure guide](https://docs.google.com/document/d/18jxCUA0bebCyYaIHy8aaKMgOQH4w5-b-iCGDWpV4K4M/edit?tab=t.v30xhdl91zel).

---

### ⚙️ Run your code for the first time

To see how your project looks in the browser, let's run your code!

1. In the terminal in VS Code, make sure you're in the `countries-app` folder. Use `pwd`, `ls`, and `cd` commands to check.
2. Run `npm install`. This will install all the libraries and dependencies needed to run your project, such as React.
3. Then run `npm run dev`. You will see a URL in the terminal output that looks something like `http://localhost:5173/`. Visit that URL in the browser to see how your project currently looks!

---

### ⚙️ Pseudo-code your pages

1. Look through the Figma designs.
2. Fill out **Part 1** of the `pseudo-code.txt` file in this folder for the Home page and Guestbook page.

---

### ⚙️ Set up files & folder structure in VS Code

1. In the `src` folder, create a `pages` folder and a `components` folder.
2. In the `pages` folder, set up each page:
   - `pages/Home/Home.jsx`
   - `pages/Guestbook/Guestbook.jsx`
   - `pages/Guestbook/Form.jsx`
3. In the `components` folder, make these 2 files:
   - `CountryCard.jsx`
   - `CountryCardContainer.jsx`
4. Add, commit, and push your code to Github.

---

### ⚙️ Set up Routes with `react-router`

Refer to this [react-router guide](https://docs.google.com/document/d/18jxCUA0bebCyYaIHy8aaKMgOQH4w5-b-iCGDWpV4K4M/edit?tab=t.hbxxe6vmm0fq#heading=h.snu4ai1ffrgi) as you do the following steps:

1. In the terminal, in your `countries-app` folder, install the `react-router` package using the command `npm install react-router`.
2. In `main.jsx`, wrap your `<App />` component in a `<BrowserRouter>` component.
3. In `App.jsx`, set up Routes for 2 pages:
   - Home page: `/`
   - Guestbook page: `/guestbook`

---

### ⚙️ Render a header in `App.jsx`

1. In `App.jsx`, render a header that contains two links:
   - "Where in the world?" should link to the Home page
   - "Guestbook" should link to the Guestbook page
2. In `App.css`, style the header.
3. Add, commit, and push your code to Github.

---

### ⚙️ In the Home page, display data from `localData.json` as CountryCard components

1. In `App.jsx`, import the `localData.json` file. This file contains an array of country objects.
2. In `App.jsx`, pass the data to the `Home` page using a prop called `countries`.
   ```jsx
   <Home countries={localData} />
   ```
3. In `Home.jsx`, pass the `countries` prop down to the `CountryCardContainer` component.
4. In `CountryCardContainer.jsx`, render a list of `CountryCard` components — one for each country.
5. In `CountryCard.jsx`, display the country's flag, name, population, capital, and region. Open `localData.json` to find where each piece of data lives in a country object. For example:
   - Name: `country.names.common` (always use the _common_ name, not the official name)
   - Flag: `country.flag.url_svg`
   - Capital: `country.capitals[0]?.name` — some countries don't have a capital!
6. In `CountryCard.jsx`, add a ❤️ button that shows a heart count of `0` for now. You'll make it work in Part 2.
7. In `App.css`, style the `Home`, `CountryCardContainer`, and `CountryCard` components to match the Figma designs.
8. Add, commit, and push your code to Github.

---

### ⚙️ Build the Guestbook page

1. In `App.jsx`, pass the `countries` prop to the `Guestbook` page too. The form will use it to list every country in a dropdown.
2. In `Form.jsx`, create the form so that the user can sign the guestbook by submitting their:
   - name
   - email
   - country (a dropdown with every country's common name)
   - message
3. Store the form's input values in a state variable.
4. Create a `handleSubmit` function so that when the user submits the form:
   - If any field is empty, show an alert asking the user to fill out every field
   - Otherwise, log the form data to the console, then clear the form
5. In `Guestbook.jsx`, render the `Form` component, plus a "Who's Stopped By" section underneath it. You'll fill this section with guestbook entries in Part 2.
6. Style the Guestbook page according to the Figma designs.
7. Add, commit, and push your code to Github.

---

### ⚙️ Clean and Comment your code

1. Clean up your code by renaming confusing variables, removing unused code, and organizing your logic. Your code should read like a newspaper: clear, easy to follow, and understandable at a glance.
2. Comment your code and explain what your code is doing. Future You will thank you.
3. Push your code to Github!

---

### 🎯 Done: The UI is built!

First, double check all the things: 

- [ ] The header links take you to the Home page and the Guestbook page
- [ ] The Home page shows a CountryCard for every country in `localData.json`, each with a ❤️ 0 button
- [ ] When you submit the Guestbook form, the form data is logged to the console
- [ ] Your pages match the Figma designs, on both mobile and desktop screen sizes
- [ ] There are no errors in the browser console

Once you've confirmed everything looks good to go, submit your Github repo link to the LMS assignment called Countries App Frontend. 

---

## Stretch Goals (optional — only do these if you have completed _all_ of the above steps)

Finished all the above steps? Fantastic! 🎉

Here are a few next-level challenges to tackle:

1. 🏆 Sort the countries on the Home page in alphabetical order. (Hint: look up `sort` and `localeCompare`.)
2. 🏆 Create the search bar on the Home page
3. 🏆 Filter countries by region on the Home page
4. 🏆 Light & Dark Mode on all pages

You can find the [designs for the search bar, region filter, and Light & Dark Mode in the Figma file.](https://www.figma.com/design/YuEMNteoQic0h6RRiYprpV/Countries-API-Project?node-id=1032-2&p=f&t=63CpCVNtkWIFmrAK-0)
