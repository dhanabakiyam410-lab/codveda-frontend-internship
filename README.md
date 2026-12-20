# Level 3 - Task 2: Performance Optimization

## Project Name
GitHub User Search

## Project Description
A React-based application that allows users to search GitHub profiles using the GitHub API.

## Performance Optimizations

1. Implemented API response caching to reduce repeated API requests.
2. Added AbortController to cancel unnecessary API requests.
3. Implemented debounced search with a 500ms delay.
4. Added lazy loading for profile images.
5. Used asynchronous image decoding.
6. Optimized CSS and responsive layouts.
7. Used Vite production build for JavaScript and CSS minification.
8. Added cache size limit to prevent unlimited memory usage.

## Technologies Used
- React.js
- JavaScript
- CSS
- GitHub REST API
- Vite
- Google Lighthouse

## Lighthouse Performance Results

- Initial Performance Score: 71
- Improved Performance Score: 97

## Production Build
Command: `npm run build`

Build Status: Successful

## Conclusion
The project was optimized to improve loading performance, reduce unnecessary API requests, and provide a better user experience.