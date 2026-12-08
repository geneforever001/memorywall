// 펼친 메뉴는 바깥을 누르거나 Esc를 누르면 닫힌다
const menus = document.querySelectorAll('.nav-dropdown');
const closeMenus = (except) => menus.forEach((menu) => { if (menu !== except) menu.open = false; });
document.addEventListener('click', (event) => closeMenus(event.target.closest('.nav-dropdown')));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenus(); });

// 개인정보처리방침·이용약관 창 (바깥 어두운 곳을 눌러도 닫힌다)
document.querySelectorAll('[data-dialog]').forEach((button) => {
    button.addEventListener('click', () => document.getElementById(button.dataset.dialog).showModal());
});
document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target.closest('.modal-close')) dialog.close();
    });
});
