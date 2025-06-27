javascript:(function() {
  // Helper to load Bootstrap 5 CSS into the new window
  function loadBootstrap(win) {
    const link = win.document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
    win.document.head.appendChild(link);
  }

  // Find all review articles on the page
  const reviews = Array.from(document.querySelectorAll('article[aria-label="Review"]'));

  // Extract relevant data for each review
  const data = reviews.map(review => {
    // Reviewer Name
    let name = '';
    const nameAnchor = review.querySelector('a.PskQHd, .N0c6q.JhRJje');
    if (nameAnchor) name = nameAnchor.textContent.trim();

    // Score: count filled star icons in this review
    let score = 0;
    const starSpan = review.querySelector('[role="img"][aria-label*="star"]');
    if (starSpan && starSpan.getAttribute('aria-label')) {
      const match = starSpan.getAttribute('aria-label').match(/([0-9.]+) out of [0-9]+ stars/);
      if (match) score = match[1];
      else score = starSpan.querySelectorAll('i').length || '';
    }

    // Date: find 'KEfuhb' or 'gyKkFe vq72z' span (often contains "days ago", "hours ago", or a date)
    let date = '';
    const dateSpan = review.querySelector('.KEfuhb, .gyKkFe.vq72z');
    if (dateSpan) date = dateSpan.textContent.trim();

    return { name, score, date };
  }).filter(r => r.name && r.score && r.date);

  // Open a new window and build a Bootstrap table
  const win = window.open('', '_blank');
  win.document.write(`
    <html>
    <head>
      <title>Google Reviews Extracted</title>
      <meta name="viewport" content="width=device-width, initial-scale=1">
    </head>
    <body class="p-4">
      <div class="container">
        <h1 class="mb-4">Google Reviews Extracted</h1>
        <table class="table table-striped table-bordered">
          <thead class="table-dark">
            <tr>
              <th>Reviewer Name</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            ${data.map(r => `
              <tr>
                <td>${r.name}</td>
                <td>${r.score}</td>
                <td>${r.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="mt-3 text-muted">${data.length} review${data.length===1?'':'s'} extracted.</div>
      </div>
    </body>
    </html>
  `);
  loadBootstrap(win);
  win.document.close();
})();