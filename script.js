const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  });
});

const toast = document.querySelector('.donation-toast');
const toastText = document.querySelector('.donation-toast__text');

document.querySelectorAll('.amount-button').forEach((button) => {
  button.addEventListener('click', () => {
    const monthly = button.closest('.donation-card').querySelector('input').checked;
    const amount = button.dataset.amount;
    toastText.textContent = `$${amount}${monthly ? ' monthly' : ''} donation selected.`;
    toast.hidden = false;
  });
});

toast?.querySelector('button').addEventListener('click', () => {
  toast.hidden = true;
});
