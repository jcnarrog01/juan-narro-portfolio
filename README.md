# Juan Narro Portfolio

## Overview

This project is a personal portfolio website for **Juan Narro**, a Computer Information Systems student focused on **web development**, **project planning**, and building practical digital solutions.

The portfolio was designed to present technical skills, project management knowledge, and featured work in a professional, modern, and honest way. It uses a one-page structure with interactive sections, responsive layouts, and visual project previews that help visitors explore the work more clearly.

## Built With

- HTML5
- CSS3
- JavaScript
- Google Apps Script
- Google Sheets

The website itself is built with plain HTML, CSS, and JavaScript without frameworks or external UI libraries. The contact form is connected to Google Apps Script and Google Sheets to receive and store real submissions.

## Main Sections

- Header and navigation
- Hero section
- About
- Skills
- Projects
- Project Management
- Contact
- Footer

## Current Features

- Responsive layout for desktop, tablet, and mobile screens
- Mobile navigation toggle
- Smooth scrolling between sections
- Active navigation state on scroll
- Scroll progress indicator
- Subtle reveal animations
- Pointer spotlight and tilt effects on supported devices
- Interactive skills tabs
- Skill logos for languages and tools
- Click-based project spotlight viewer
- Real project screenshot previews
- Downloadable PDF resume
- English custom validation messages in the contact form
- Working contact form connected to Google Sheets through Apps Script
- Hidden honeypot field for basic spam filtering
- Custom favicon using `JN_logo.png`

## Featured Projects

### 1. Campus Finds

Campus Finds is a responsive student marketplace concept designed to help college students browse, list, and discover items within their campus community.

**Highlights**

- Responsive single-page website
- Search and filter interaction
- Listing form
- localStorage usage
- User-focused marketplace layout

**Live Site**  
https://jcnarrog01.github.io/campus-finds/

**GitHub Repository**  
https://github.com/jcnarrog01/campus-finds

### 2. Nevula

Nevula is a travel-inspired apparel website built around a modern clothing brand, product drops, and a ticket-based destination giveaway experience.

**Highlights**

- Multi-page brand website
- Products page
- Countdown page
- Simulated cart and ticket system
- Modern brand-focused UI

**Live Site**  
https://jcnarrog01.github.io/Nevula.b/

**GitHub Repository**  
https://github.com/jcnarrog01/Nevula.b

### 3. ProjectFlow

ProjectFlow is an interactive project planning dashboard that helps users organize tasks, track budgets, monitor progress, and preview a future database structure.

**Highlights**

- Task builder
- Budget calculator
- Dynamic timeline
- Progress tracking
- localStorage persistence
- PostgreSQL schema planning

**Live Site**  
https://jcnarrog01.github.io/projectflow/

**GitHub Repository**  
https://github.com/jcnarrog01/projectflow

## Contact Form Setup

The contact form is configured to:

- validate form fields in English on the client side
- send submissions using JavaScript without reloading the page
- post data to a live Google Apps Script web app
- store submissions in a connected Google Sheet

The form currently captures:

- Name
- Email
- Message

## What I Learned

Through this project, I practiced:

- building a more polished portfolio without relying on frameworks
- designing responsive layouts that adapt more reliably across screen sizes
- creating interactive JavaScript features in a beginner-friendly way
- improving project presentation through screenshot-based previews
- structuring a cleaner content flow for portfolio visitors
- connecting a static website to Google Apps Script and Google Sheets for real form handling
- combining design decisions with project planning and structured thinking

## Future Improvements

- Add email notifications for new contact form submissions
- Strengthen spam protection for the contact form
- Expand the portfolio with more projects and case studies
- Continue improving accessibility and cross-browser testing
- Add deeper database-backed features in future versions

## Project Structure

```text
Juan_Narro_Portfolio/
|-- index.html
|-- style.css
|-- script.js
|-- Juan Narro Updated resume.pdf
|-- README.md
`-- Imgs/
    |-- JN_logo.png
    |-- perfil_image.jpg
    |-- Campus_Finds.jpg
    |-- Campus_Finds_2.jpg
    |-- Nevula.jpg
    |-- Nevula_2.jpg
    |-- ProjectFlow.jpg
    |-- ProjectFlow_2.jpg
    `-- skill logos
```

## Notes

- This version is portfolio-ready and deployable as a static site.
- The contact form depends on a live Google Apps Script deployment and connected Google Sheet.
- If the Apps Script code is changed later, the web app should be redeployed so the public `/exec` URL uses the latest version.
- The resume is included as a downloadable PDF.
