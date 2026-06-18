const copyrightElement = document.querySelector('.faint');

const currentYear = new Date().getFullYear();

copyrightElement.innerHTML = `${currentYear} The M's Furniture.<br> All rights reserved`;