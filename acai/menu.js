// On a phone, choosing a link of the menu closes it. It is the only script of the website.
document.getElementById('menu').addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.hidePopover?.() })
