const body = document.body;
const themeButton = document.getElementById('themeToggle');
const yearNode = document.getElementById('year');

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const savedTheme = localStorage.getItem('preferred-theme');
const initialTheme = savedTheme || (prefersDark.matches ? 'dark' : 'light');

function applyTheme(mode) {
    const theme = mode === 'dark' ? 'dark' : 'light';
    body.dataset.theme = theme;
    localStorage.setItem('preferred-theme', theme);
    if (themeButton) {
        themeButton.textContent = theme === 'dark' ? '☀️' : '🌗';
    }
}

if (themeButton) {
    themeButton.addEventListener('click', () => {
        const nextTheme = body.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
    });
}

applyTheme(initialTheme);

if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
}

prefersDark.addEventListener('change', (event) => {
    if (!localStorage.getItem('preferred-theme')) {
        applyTheme(event.matches ? 'dark' : 'light');
    }
});

// jQuery enhancements
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.jQuery === 'undefined') return;

    const $skills = $('.skill');

    $skills.each(function (index) {
        const $skill = $(this);
        const level = Number($skill.data('level')) || 0;
        const $bar = $skill.find('.skill-bar span');

        $skill.attr('role', 'img');
        $skill.attr('aria-label', `${$skill.data('skill')} proficiency ${level} percent`);

        $bar.delay(index * 150).animate({ width: `${level}%` }, 800, 'swing');
    });

    $('.skill').on('mouseenter focus', function () {
        const level = $(this).data('level');
        $(this).find('.skill-bar span').text(`${level}%`);
    });

    $('.skill').on('mouseleave blur', function () {
        $(this).find('.skill-bar span').text('');
    });
});
