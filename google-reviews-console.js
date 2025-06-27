(function() {
  const reviews = Array.from(document.querySelectorAll('article[aria-label="Review"]'));
  const data = reviews.map(review => {
    // Name
    let name = '';
    const nameA = review.querySelector('.N0c6q.JhRJje a.PskQHd');
    if (nameA) name = nameA.textContent.trim();

    // Score
    let score = '';
    const star = review.querySelector('span[role="img"][aria-label*="star"]');
    if (star) {
      const match = star.getAttribute('aria-label').match(/([0-9.]+) out of [0-9]+ stars/);
      if (match) score = match[1];
    }

    // Date
    let date = '';
    const dateSpan = review.querySelector('.KEfuhb');
    if (dateSpan) date = dateSpan.textContent.trim();

    return {name, score, date};
  });
  console.table(data);
})();