(function () {
  // Remove any existing modal from a prior run
  if (window.__formFieldModal__) {
    window.__formFieldModal__.remove();
    delete window.__formFieldModal__;
  }

  const d = document;
  const forms = [...d.forms];
  const rows = [];

  forms.forEach((form, fi) => {
    const fields = [...form.querySelectorAll('input, select, textarea')];
    fields.forEach(f => {
      const tag = f.tagName.toLowerCase();
      const type = (f.getAttribute('type') ||
        (tag === 'textarea' ? 'textarea' :
         tag === 'select' ? 'select' : 'text')).toLowerCase();

      const name = f.name || '';
      const id = f.id || '';
      let value = '';

      if (tag === 'select') {
        value = [...f.options].filter(o => o.selected).map(o => o.value).join(', ');
      } else if (type === 'checkbox' || type === 'radio') {
        if (!f.checked) return; // omit unchecked
        value = f.value;
      } else {
        value = f.value;
      }

      rows.push({
        formIndex: fi,
        formId: form.id || '',
        formName: form.getAttribute('name') || '',
        tag,
        type,
        name,
        id,
        value
      });
    });
  });

  function esc(s) {
    return (s == null ? '' : String(s))
      .replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c]));
  }

  let html = '<div id="__formFieldModal__" style="all:initial;position:fixed;inset:5%;background:#fff;color:#222;font:14px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen,Ubuntu,Cantarell,Open Sans,Helvetica Neue,sans-serif;border:2px solid #444;box-shadow:0 8px 32px rgba(0,0,0,.35);padding:16px;z-index:2147483647;overflow:auto;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">'
       +  '<h1 style="all:initial;font-size:16px;font-weight:600;color:#111;">Form Fields (' + rows.length + ')</h1>'
       +  '<div style="display:flex;gap:8px;">'
       +    '<button data-action="copy" style="all:initial;font:inherit;background:#2563eb;color:#fff;padding:6px 10px;border-radius:4px;cursor:pointer;">Copy TSV</button>'
       +    '<button data-action="close" style="all:initial;font:inherit;background:#aaa;color:#000;padding:6px 10px;border-radius:4px;cursor:pointer;">Close</button>'
       +  '</div>'
       + '</div>';

  html += '<div style="max-height:70vh;overflow:auto;"><table style="border-collapse:collapse;width:100%;font:inherit;">'
       +  '<thead><tr style="background:#f1f5f9;">'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">#Form</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Form Id</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Form Name</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Tag</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Type</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Name</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Id</th>'
       +    '<th style="text-align:left;padding:4px 6px;border:1px solid #ccc;">Value</th>'
       +  '</tr></thead><tbody>';

  rows.forEach((r, i) => {
    html += '<tr style="background:' + (i % 2 ? '#ffffff' : '#f8fafc') + ';">'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.formIndex) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.formId) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.formName) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.tag) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.type) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.name) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;">' + esc(r.id) + '</td>'
         +    '<td style="padding:3px 6px;border:1px solid #ddd;max-width:320px;overflow-wrap:anywhere;">' + esc(r.value) + '</td>'
         +  '</tr>';
  });

  html += '</tbody></table></div>';
  html += '<div style="margin-top:8px;font-size:11px;color:#555;">Inspector bookmarklet. Unchecked checkboxes/radios omitted. Password values shown raw. Close to remove.</div>';
  html += '</div>';

  const wrap = d.createElement('div');
  wrap.innerHTML = html;
  d.body.appendChild(wrap.firstChild);

  window.__formFieldModal__ = d.getElementById('__formFieldModal__');
  window.__formFieldModal__.addEventListener('click', e => {
    const action = e.target.getAttribute('data-action');
    if (action === 'close') {
      window.__formFieldModal__.remove();
      delete window.__formFieldModal__;
    } else if (action === 'copy') {
      const tsv = 'formIndex\tformId\tformName\ttag\ttype\tname\tid\tvalue\n' +
        rows.map(r =>
          [r.formIndex, r.formId, r.formName, r.tag, r.type, r.name, r.id,
           r.value.replace(/\t/g, '\\t').replace(/\n/g, '\\n')]
            .join('\t')
        ).join('\n');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(tsv)
          .then(() => {
            e.target.textContent = 'Copied';
            setTimeout(() => { e.target.textContent = 'Copy TSV'; }, 2000);
          })
          .catch(() => alert('Copy failed'));
      } else {
        alert('Clipboard API not available');
      }
    }
  });
})();