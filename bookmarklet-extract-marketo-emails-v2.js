(function() {
    // Use older syntax for better bookmarklet compatibility
    var emailDivs = document.querySelectorAll('div.x-grid3-col-email');
    
    var emails = Array.prototype.slice.call(emailDivs).map(function(div) {
        return div.innerText.trim();
    });
    
    var emailString = emails.join('\n');

    var newWindow = window.open();
    newWindow.document.open();

    // Build HTML using string concatenation for maximum compatibility
    var newPageHtml =
        '<!DOCTYPE html>'
        + '<html lang="en">'
        + '<head>'
        + '    <meta charset="UTF-8">'
        + '    <title>Extracted Marketo Emails (v2)</title>'
        + '    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">'
        + '    <style>body { padding: 2rem; } textarea { font-family: monospace; }</style>'
        + '</head>'
        + '<body>'
        + '    <div class="container">'
        + '        <h1 class="mb-4">Extracted Emails</h1>'
        + '        <p class="text-muted">Found ' + emails.length + ' email(s).</p>'
        + '        <div class="form-group">'
        + '            <textarea class="form-control" id="email-textarea" rows="15" readonly>' + emailString + '</textarea>'
        + '        </div>'
        + '        <button id="copy-btn" class="btn btn-primary mt-3">Copy to Clipboard</button>'
        + '        <p id="copy-feedback" class="text-success mt-2" style="display:none;">Copied!</p>'
        + '    </div>'
        + '    <script>'
        + '        document.getElementById("copy-btn").addEventListener("click", function() {
            var textarea = document.getElementById("email-textarea");
            textarea.select();
            document.execCommand("copy");
            document.getElementById("copy-feedback").style.display = "block";
            setTimeout(function() {
                document.getElementById("copy-feedback").style.display = "none";
            }, 2000);
        });'
        + '    </script>'
        + '</body>'
        + '</html>';

    newWindow.document.write(newPageHtml);
    newWindow.document.close();
})();
