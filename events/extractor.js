function extractWebinars() {
    const html = document.getElementById('inputHTML').value;
    const outputDiv = document.getElementById('output');
    const copyBtn = document.getElementById('copyBtn');
    const csvOutput = document.getElementById('csvOutput');
    outputDiv.innerHTML = "";
    copyBtn.style.display = "none";
    csvOutput.style.display = "none";
    csvOutput.value = "";

    // DOMParser to parse the HTML input
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const cards = doc.querySelectorAll('.card');
    if (!cards.length) {
        outputDiv.innerHTML = '<div class="alert alert-warning">No webinars found. Please check your HTML.</div>';
        return;
    }

    // Table header
    let tableHTML = `
    <div class="table-responsive">
    <table class="table table-bordered table-striped align-middle" id="resultsTable">
        <thead class="table-light">
            <tr>
                <th>Webinar Name</th>
                <th>Date</th>
                <th>Link</th>
                <th>Image</th>
            </tr>
        </thead>
        <tbody>
    `;

    // For CSV
    let csvRows = [["Webinar Name", "Date", "Link", "Image"]];

    cards.forEach(card => {
        // Webinar Name
        let titleTag = card.querySelector('.card-title a');
        let name = titleTag ? titleTag.textContent.trim() : "";

        // Link (full URL)
        let link = titleTag ? titleTag.href : "";

        // Image (full URL)
        let imgTag = card.querySelector('.card-img-top');
        let image = imgTag ? imgTag.src : "";

        // Date (last .card-text in .card-body)
        let cardBody = card.querySelector('.card-body');
        let descParas = cardBody ? cardBody.querySelectorAll('.card-text') : [];
        let date = descParas.length ? descParas[descParas.length - 1].textContent.trim() : "";

        tableHTML += `
            <tr>
                <td>${escapeHTML(name)}</td>
                <td>${escapeHTML(date)}</td>
                <td><a href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link)}</a></td>
                <td><a href="${escapeHTML(image)}" target="_blank" rel="noopener noreferrer">${escapeHTML(image)}</a></td>
            </tr>
        `;

        csvRows.push([
            name,
            date,
            link,
            image
        ]);
    });

    tableHTML += `
        </tbody>
    </table>
    </div>
    `;
    outputDiv.innerHTML = tableHTML;

    // Prepare CSV text
    let csvString = csvRows.map(row =>
        row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(",")
    ).join("\n");
    csvOutput.value = csvString;
    csvOutput.style.display = "block";
    copyBtn.style.display = "inline-block";
}

// Utility to escape HTML special characters
function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, function(m) {
        return ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[m];
    });
}

// Copy the CSV output to clipboard
function copyTableCSV() {
    const csvOutput = document.getElementById('csvOutput');
    csvOutput.select();
    csvOutput.setSelectionRange(0, 99999); // For mobile devices
    document.execCommand('copy');
    // Feedback
    const copyBtn = document.getElementById('copyBtn');
    copyBtn.textContent = "Copied!";
    setTimeout(() => { copyBtn.textContent = "Copy to Clipboard"; }, 1500);
}