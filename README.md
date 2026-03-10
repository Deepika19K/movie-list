A React Movie Listing Application that allows users to browse, search, and filter movies using The Movie Database (TMDB) API.
The application implements infinite scrolling (RecyclerView-like behavior) to efficiently load large movie lists.

## Features:
 Search movies by title
 Filter movies by genre
 Infinite scrolling using Intersection Observer
 Movie details modal
 Debounced search to reduce API calls
 Fully responsive UI
 Modern UI using Tailwind CSS

## Installation
1. Clone the repository
git clone https://github.com/your-username/movie-list-app.git
2. Go to the project directory
cd movie-list-app
3. Install dependencies
npm install
4. Start the development server
npm run dev
App will run at: http://localhost:5173
## Tech Stack:
    Frontend: React
    Icons: lucide-react
    Styling: Tailwind CSS
    API: TMDB (The Movie Database)
## Performance Optimizations:
 Debounced search input
 Infinite scrolling
 Lazy movie loading
 Efficient React Hooks usage