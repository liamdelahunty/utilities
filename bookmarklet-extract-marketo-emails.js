(function() {
    // 1. Find all the email elements on the page
    const emailDivs = document.querySelectorAll('div.x-grid3-col-email');

    // 2. Extract the text content (the email address) from each element
    const emails = Array.from(emailDivs).map(div => div.innerText.trim());

    // 3. Join the emails into a single string, separated by newlines
    const emailString = emails.join('\n');

    // 4. Create the HTML for the new page
    const newPageHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Extracted Marketo Emails</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                body { padding: 2rem; }
                textarea { font-family: monospace; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1 class="mb-4">Extracted Emails</h1>
                <p class="text-muted">Found ${emails.length} email(s).</p>
                <div class="form-group">
                    <textarea class="form-control" id="email-textarea" rows="15" readonly>${emailString}</textarea>
                </div>
                <button id="copy-btn" class="btn btn-primary mt-3">Copy to Clipboard</button>
                <p id="copy-feedback" class="text-success mt-2" style="display:none;">Copied!</p>
            </div>
            <script>
                document.getElementById('copy-btn').addEventListener('click', function() {
                    const textarea = document.getElementById('email-textarea');
                    textarea.select();
                    document.execCommand('copy');
                    document.getElementById('copy-feedback').style.display = 'block';
                    setTimeout(() => {
                        document.getElementById('copy-feedback').style.display = 'none';
                    }, 2000);
                });
            </script>
        </body>
        </html>
    `;

    // 5. Open a new window and write the HTML to it
    const newWindow = window.open();
    newWindow.document.open();
    newWindow.document.write(newPageHtml);
    newWindow.document.close();
})();
