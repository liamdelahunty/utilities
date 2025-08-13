(function() {
  function escapeHTML(str) {
    return (str || '').replace(/[&<>"']/g, function(m) {
      return ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
      })[m];
    });
  }

  // --- Extract overall score and number of reviews ---
  let overallScore = '';
  let totalReviews = '';
  // Try to find the container for the ratings summary
  const summary = document.querySelector('.ZHxQXb.CkDMub');
  if (summary) {
    const scoreDiv = summary.querySelector('.fCXdKb.FWH0ab');
    if (scoreDiv) {
      overallScore = scoreDiv.textContent.trim();
    }
    const totalReviewsSpan = summary.querySelector('.FWH0ab.vq72z > span');
    if (totalReviewsSpan) {
      // e.g., "287 reviews"
      const match = totalReviewsSpan.textContent.match(/(\d[\d,]*) reviews/);
      if (match) {
        totalReviews = match[1].replace(/,/g, '');
      }
    }
  }

  // --- Extract reviews ---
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

  // --- Output in Bootstrap table in a new window ---
  const win = window.open('', '_blank');
  win.document.write(`
    <html>
      <head>
        <title>Google Reviews Extracted</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
      </head>
      <body class="p-4">
        <div class="container">
          <h1 class="mb-4">Google Reviews Extracted</h1>
          <div class="mb-3">
            <strong>Overall Score:</strong> ${escapeHTML(overallScore)}<br>
            <strong>Total Reviews:</strong> ${escapeHTML(totalReviews)}
          </div>
          <table class="table table-striped table-bordered">
            <thead class="table-dark">
              <tr>
                <th>#</th>
                <th>Reviewer Name</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              ${data.map((r, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td>${escapeHTML(r.name)}</td>
                  <td>${escapeHTML(r.score)}</td>
                  <td>${escapeHTML(r.date)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="mt-3 text-muted">${data.length} review${data.length===1?'':'s'} extracted.</div>
        </div>
      </body>
    </html>
  `);
  win.document.close();
})();