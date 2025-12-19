document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5)";
  });
  card.addEventListener('mouseout', () => {
    card.style.boxShadow = "none";
  });
});
