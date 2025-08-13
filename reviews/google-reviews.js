/*
|--------------------------------------------------------------------------
| Google Business Profile Reviews
|--------------------------------------------------------------------------
| https://www.google.com/search?q=Croner-i&stick=H4sIAAAAAAAA_-NgU1I1qDCxMDczSEo1TzUwSrZINTe0AgolW1omJlkkJSaamViYmlksYuVwLsrPSy3SzQQA6g9rFDQAAAA&hl=en&mat=CV_NqqVvkTo1ElcBYJahabt0aukoj07YrS7OR-Bydu18fmcBO81opQPch8PIWmN5k5sPGsYUyWpOY2sprO6ynxbNyGh3iS_45u64IGA6ZeeVqoXwaTzc9znurakQpVBZ-gg&authuser=0
| You might need to look at the shadow dom first
| document.querySelectorAll('article[aria-label="Review"]').length
| Run the code in the console.
| Get a nice page with the last 100 reviews
|
*/
(function() {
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
  win.document.close();
})();