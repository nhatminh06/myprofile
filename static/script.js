// Dropdown menu logic for avatar
const avatarMini = document.querySelector('.dashboard-avatar-mini');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (avatarMini && dropdownMenu) {
  avatarMini.addEventListener('click', (event) => {
    event.stopPropagation();
    dropdownMenu.style.opacity = dropdownMenu.style.opacity === '1' ? '0' : '1';
    dropdownMenu.style.visibility = dropdownMenu.style.visibility === 'visible' ? 'hidden' : 'visible';
    dropdownMenu.style.transform = dropdownMenu.style.opacity === '1' ? 'translateY(0)' : 'translateY(-10px)';
  });
  document.addEventListener('click', (event) => {
    if (!dropdownMenu.contains(event.target) && event.target !== avatarMini) {
      dropdownMenu.style.opacity = '0';
      dropdownMenu.style.visibility = 'hidden';
      dropdownMenu.style.transform = 'translateY(-10px)';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  if (main) {
    main.id ||= 'main-content';
    const skipLink = document.createElement('a');
    skipLink.className = 'skip-link';
    skipLink.href = `#${main.id}`;
    skipLink.textContent = 'Skip to main content';
    document.body.prepend(skipLink);
  }

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.rel = 'noopener noreferrer';
  });

  const filterButtons = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (filterButtons.length > 0 && blogCards.length > 0) {
    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
      button.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');

        filterButtons.forEach((item) => {
          item.classList.remove('active');
          item.setAttribute('aria-pressed', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');

        blogCards.forEach((card) => {
          const tags = card.getAttribute('data-tags');
          const visible = filter === 'all' || (tags && tags.includes(filter));
          card.style.display = visible ? 'block' : 'none';

          if (visible && !reduceMotion) {
            card.style.animation = 'fadeSlideUp 0.6s ease forwards';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 100);
          }
        });
      });
    });
  }
});

const terminalInput = document.querySelector('#terminal-command');
document.querySelectorAll('footer a[href="/static/Resume.pdf"]').forEach((link) => link.remove());
const terminalOutput = document.querySelector('#terminal-output');
if (terminalInput && terminalOutput) {
  const history = [];
  let historyIndex = 0;
  const commands = {
    help: 'help  whoami  pwd  ls  cd <section>  cat about.txt  clear  history',
    whoami: 'Minh Pham — CS + Mathematics @ University of Minnesota',
    pwd: '/home/minh/portfolio',
    ls: 'projects/  research/  writing/  experience/  resume.pdf  about.txt',
    'cat about.txt': 'I build measurable systems across distributed software, Linux, cloud infrastructure, security, GPU performance, and ML systems.',
    'cd projects': 'Opening projects/ ...',
    'cd research': 'Opening research/ ...',
    'cd writing': 'Opening writing/ ...',
    'cd experience': 'Opening about/ ...',
    'cd resume.pdf': 'Opening resume.pdf ...'
  };
  terminalInput.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') { event.preventDefault(); const options = ['help', 'whoami', 'pwd', 'ls', 'cd projects', 'cd research', 'cd writing', 'cat about.txt', 'clear', 'history']; const match = options.find((option) => option.startsWith(terminalInput.value.toLowerCase())); if (match) terminalInput.value = match; return; }
    if (event.key === 'ArrowUp') { event.preventDefault(); historyIndex = Math.max(0, historyIndex - 1); terminalInput.value = history[historyIndex] || ''; return; }
    if (event.key === 'ArrowDown') { event.preventDefault(); historyIndex = Math.min(history.length, historyIndex + 1); terminalInput.value = history[historyIndex] || ''; return; }
    if (event.key !== 'Enter') return;
    const command = terminalInput.value.trim().toLowerCase();
    if (command) history.push(command);
    historyIndex = history.length;
    if (command === 'clear') terminalOutput.textContent = '';
    else if (command === 'history') terminalOutput.textContent = history.map((item, index) => `${index + 1}  ${item}`).join('\n');
    else if (commands[command]) { terminalOutput.textContent = commands[command]; if (command.startsWith('cd ')) setTimeout(() => { window.location.href = command === 'cd resume.pdf' ? '/static/Resume.pdf' : `${command.slice(3)}.html`; }, 120); }
    else terminalOutput.textContent = `command not found: ${command}. Type help.`;
    terminalInput.value = '';
  });
}
