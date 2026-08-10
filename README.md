# Week 9: CommunityHub

## Author

* **Name:** Your Full Name
* **GitHub:** [@priestrivers](https://github.com/priestrivers)
* **Date:** August 10, 2026

## Project Description

CommunityHub is a neighborhood notice board built with React, React Router, and Tailwind CSS. The project was developed as the Week 9 mini-project for Lessons 17–18, focusing on React effects, data fetching, routing, custom hooks, styling, and accessibility.

The design uses a literal corkboard metaphor, with neighborhood notices displayed as pinned index cards against a warm sand background with a dotted board texture. The interface uses a deep teal-black color for text, burnt orange for actions, muted gold for pins, and sage green for metadata.

## Technologies Used

* React
* React Router DOM
* Tailwind CSS
* JavaScript
* HTML5
* CSS3
* JSONPlaceholder REST API
* LocalStorage
* Vite

## Features

* React Router navigation with shared layouts and nested routes
* Dynamic `/posts/:postId` routes for individual notices
* Active navigation links using `NavLink`
* Wildcard 404 page
* Data fetching from the JSONPlaceholder API
* Custom `useFetch` hook with loading, error, and retry states
* Custom `useLocalStorage` hook
* Create Post form with client-side validation
* Locally saved posts using `localStorage`
* Like/unlike notices with persistent local storage
* Search and filter functionality on the Posts page
* Reusable Button, Input, Card, LoadingSpinner, and ErrorMessage components
* Responsive pinned-note/corkboard design
* Accessible form inputs with labels and ARIA attributes
* Keyboard-friendly navigation
* Visible focus states
* Skip-to-content link
* Reduced-motion support
* Daily challenge components including Timer, UserSearch, and Tabs

## How to Run

1. Clone this repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd CommunityHub
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local development URL provided by Vite in your browser.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Lessons Learned

While building CommunityHub, I learned how to work with React effects, API data fetching, routing, and custom hooks.

I also improved my understanding of:

* Creating reusable custom hooks such as `useFetch` and `useLocalStorage`
* Managing loading, error, and retry states when working with APIs
* Creating dynamic routes with React Router
* Building reusable and accessible React components
* Managing form validation and user input
* Persisting data using `localStorage`
* Implementing search and filtering functionality
* Creating accessible interfaces using semantic HTML and ARIA attributes
* Using `useEffect` to manage timers, API requests, and other side effects
* Creating responsive and consistent UI designs with Tailwind CSS

## Challenges Faced

One challenge was managing API data fetching across multiple pages. I solved this by creating a reusable `useFetch` custom hook that handles loading, errors, and refetching instead of repeating the same logic in each component.

Another challenge was creating a form that validates user input before saving a new notice. I added client-side validation to ensure the title is provided and the body contains at least 10 characters.

Persisting user-created notices and liked notices was another challenge. Since the project does not have a backend yet, I used `localStorage` to keep this information available between page refreshes.

I also focused on accessibility throughout the project by using semantic interactive elements, properly associated form labels, ARIA attributes, keyboard-friendly navigation, visible focus states, and a skip-to-content link.



[View Live Demo](https://your-deployed-url.com)
