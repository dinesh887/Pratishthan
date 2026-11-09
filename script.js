/* ---------- Registration-closed notice ---------- */
const registrationClosedModal = document.getElementById('registrationClosedModal');
const registrationClosedDialog = bootstrap.Modal.getOrCreateInstance(registrationClosedModal);

document.querySelectorAll('.registration-closed-trigger').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    registrationClosedDialog.show();
  });
});

/* ---------- UX: scroll reveal, back-to-top ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if(en.isIntersecting){
    en.target.classList.add('in');
    io.unobserve(en.target);
  }
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
const toTop = document.getElementById('toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 500), {passive:true});
toTop.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));

/* Close mobile menu after clicking a link */
document.querySelectorAll('#nav .nav-link').forEach(link => link.addEventListener('click', () => {
  bootstrap.Collapse.getInstance(document.getElementById('nav'))?.hide();
}));
