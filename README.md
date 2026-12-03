# ATOMAKER

**Live Website:** https://atomaker.vercel.app

Hey, So this is a project that me and my friends, Arpith, Pratyush, worked on for almost 2 years during school for an event called Digital Dreams.

Our goal was to build a website that could make learning about atoms more interactive. We often learn about atomic structure through textbook diagrams, memorising protons, neutrons, electrons and different atomic models etc. But we thought it would be much more interesting if students could actually build an atom themselves, experiment with its components and see how it relates to the world around them.

This is also a combined project with another group from our school, **Atomview**, who worked on a molecule renderer. We eventually brought our projects together so that users could explore both atoms and molecules through the same learning experience.

## 3 Parts

### 1. History of Atomic Models

How did our understanding of the atom evolve over more than 2,000 years?

This section takes you through the development of atomic theory, starting with Democritus and moving through the contributions of Dalton, J.J. Thomson, Rutherford, Bohr and finally Schrödinger.

Each scientist has a dedicated page containing information about their work, their proposed atomic model and the scientific ideas behind it. The section is designed as an interactive timeline, making it easier to understand how each new discovery changed the way we thought about the atom.

<table>
  <tr>
    <td><img src="docs/images/History_1.png" alt="History of Atomic Models 1"></td>
    <td><img src="docs/images/History_2.png" alt="History of Atomic Models 2"></td>
    <td><img src="docs/images/History_3.png" alt="History of Atomic Models 3"></td>
  </tr>
</table>

### 2. Build Your Own Atom

This is the actual atom builder. Here, you can add protons, neutrons and electrons to create your own atom and see what happens as you change the number of each particle.

The builder displays information about the atom you create, including its element, atomic number, mass and other properties. It also has a 3D interface where you can view the atom and experiment with its structure.

We also included different atomic models, including the Bohr model and Schrödinger's quantum mechanical model. The Schrödinger model includes visual representations of s, p, d and f orbitals.

The idea was to make atomic structure something you could actually experiment with instead of just memorising it from a textbook.

<table>
  <tr>
    <td><img src="docs/images/Atom_1.png" alt="Build Your Own Atom 1"></td>
    <td><img src="docs/images/Atom_2.png" alt="Build Your Own Atom 2"></td>
  </tr>
  <tr>
    <td><img src="docs/images/Atom_3.png" alt="Build Your Own Atom 3"></td>
    <td><img src="docs/images/Atom_4.png" alt="Build Your Own Atom 4"></td>
  </tr>
</table>

One of the features we added here was the integration with Atomview. You can use the **View this in a model** button to open your atom in their molecule renderer and explore it further.

### 3. Scale of the Universe

This section is about understanding just how big or small things actually are.

We wanted to show how an atom compares to other objects in the universe, starting from subatomic particles and moving all the way to planets, stars and galaxies.

It uses an interactive, zoomable scale where you can move between objects of vastly different sizes. Each object has its own visual representation, size and description.

It is quite interesting to see how something as small as an atom compares to the objects we see around us every day, and then to the much larger structures in the universe.

<table>
  <tr>
    <td><img src="docs/images/Scale_1.png" alt="Scale of the Universe 1"></td>
    <td><img src="docs/images/Scale_2.png" alt="Scale of the Universe 2"></td>
  </tr>
  <tr>
    <td><img src="docs/images/Scale_3.png" alt="Scale of the Universe 3"></td>
    <td><img src="docs/images/Scale_4.png" alt="Scale of the Universe 4"></td>
  </tr>
</table>

## Working With Atomview

As mentioned earlier, we collaborated with another group called **Atomview**, who were working on a similar idea.

They developed a molecule renderer, and we decided to combine our projects. Atomaker focuses on individual atoms, while Atomview allows users to explore how atoms come together to form molecules.

We integrated links between the two websites so users can move between the projects. From our atom builder, you can open your atom in their molecule renderer, and you can also visit Atomaker from their website.

We had a lot of fun working with them, and combining the two projects made the overall experience much more complete.

## How We Built It

We used a combination of languages and libraries since each part of the project had different requirements.

- **Website:** HTML, CSS and JavaScript.
- **Build Your Own Atom:** Originally developed using Python, with libraries like VisPy, PyOpenGL and NumPy. The current web implementation uses React, TypeScript, Three.js and React Three Fiber.
- **Scale of the Universe:** JavaScript and TypeScript, with PixiJS for rendering and animations.
- **Feedback System:** Google Apps Script and Google Sheets.

We mainly worked in Visual Studio Code and spent a lot of time fixing bugs, testing the different sections and making sure everything worked together properly.

## Feedback

We also added a feedback section to the website where visitors can leave their name, email, comments, feedback category and a star rating.

The submissions are stored in Google Sheets using Google Apps Script. We also set up email notifications for new submissions, along with a separate interface to view the feedback received.

We wanted people to be able to share their thoughts about the website so that we could see what worked and what could be improved.

## The Team

The project was divided into three main parts:

- **Pratyush:** Website and informative section.
- **Arpith:** Build Your Own Atom.
- **Daksh:** Scale of the Universe.

We all worked together on integrating the different sections, fixing bugs and preparing the final presentation.

We spent almost two years working on this project, learning new things, trying out different approaches and making changes along the way. It was a great experience getting to build something like this with our friends, especially seeing the different parts finally come together.

Thanks for checking out Atomaker!

---
