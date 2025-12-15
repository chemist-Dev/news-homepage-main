# Frontend Mentor - News homepage solution

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./preview.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Grid
- Flexbox
- Mobile-first workflow

### What I learned

Creating this news homepage was a great practice for CSS Grid and Flexbox layouts. The most challenging part was ensuring the responsiveness of the grid layout and making sure the navigation menu worked smoothly on mobile devices.

I also learned how to use the `<picture>` element to switch between different image sources for different screen sizes, which helps in optimizing performance and art direction.

```html
<picture>
  <source media="(max-width: 768px)" srcset="./assets/images/image-web-3-mobile.jpg">
  <img src="./assets/images/image-web-3-desktop.jpg" alt="web 3.0" class="main-img">
</picture>
```

And ensuring the mobile menu is accessible and easy to toggle:

```js
menuIcon.addEventListener('click', () => {
    nav.classList.add('active');
});
```

### Continued development

In future projects, I want to explore more about CSS Grid areas and how to make layouts even more dynamic without relying heavily on media queries for every small change. I also plan to improve my JavaScript skills to add more interactive features.

## Author

- Website - [Abdelaziz Reda](https://abdelaziz-chemistdev.vercel.app/)


## Acknowledgments

Thanks to Frontend Mentor for providing this challenging and realistic design to practice on.
