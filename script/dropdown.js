const toggle_btn = document.querySelector('.navbar-toggle_btn');
const toggle_btnIcon = document.querySelector('.navbar-toggle_btn i');
const dropdownMenu = document.querySelector('.dropdown_menu');

toggle_btn.onclick = function dropdownFunction()
{
    dropdownMenu.classList.toggle('open');
    const isOpen = dropdownMenu.classList.contains('open');

    toggle_btnIcon.classList = isOpen
    ? 'fa fa-duotone fa-solid fa-xmark'
    : 'fa fa-duotone fa-solid fa-bars';
    
}