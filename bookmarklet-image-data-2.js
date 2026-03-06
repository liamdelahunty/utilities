javascript:(function(){
  /* ---------- 1️⃣ Collect image data ---------- */
  const rows = [];
  document.querySelectorAll('img').forEach((img,i)=>{
    const src   = img.currentSrc||img.src||'';
    const w     = img.naturalWidth||img.width||'';
    const h     = img.naturalHeight||img.height||'';
    const alt   = img.alt||'';
    const title = img.title||'';
    const parentLink = img.closest('a')?.href||'';
    let ext = '';
    try{
      const u = new URL(src, location.href);
      const param = u.searchParams.get('url');
      const path = param ? new URL(decodeURIComponent(param), location.href).pathname : u.pathname;
      const name = path.split('/').pop();
      if(name && name.includes('.')) ext = name.split('.').pop().toLowerCase();
    }catch(e){}
    rows.push({idx:i+1, src, ext, w, h, alt, title, parentLink});
  });

  /* ---------- 2️⃣ Helper: CSV conversion ---------- */
  function rowsToCsv(data){
    const header = ['Index','Image URL','Extension','Width','Height','Alt','Title','Parent Link'];
    const lines = [header.join(',')];
    data.forEach(r=>{
      const line = [
        r.idx,
        `"${r.src.replace(/"/g,'""')}"`,
        `"${r.ext.replace(/"/g,'""')}"`,
        r.w,
        r.h,
        `"${r.alt.replace(/"/g,'""')}"`,
        `"${r.title.replace(/"/g,'""')}"`,
        `"${r.parentLink.replace(/"/g,'""')}"`
      ].join(',');
      lines.push(line);
    });
    return lines.join('\n');
  }

  /* ---------- 3️⃣ Function that opens a new tab ---------- */
  function openResultTab(){
    const newWin = window.open('', '_blank');
    if(!newWin){
      alert('Popup blocker prevented opening a new tab. Please allow popups for this site.');
      return;
    }

    /* ----- basic HTML skeleton ----- */
    const doc = newWin.document;
    doc.write('<!doctype html><html><head>');
    doc.write('<meta charset="utf-8"><title>Images on '+location.hostname+'</title>');
    doc.write('</head><body>');
    doc.write('<h2>Images found on '+location.href+' ('+rows.length+')</h2>');

    /* ----- Export CSV button ----- */
    doc.write('<button id="exportCsvBtn">Export CSV</button><br/><br/>');

    /* ----- Table ----- */
    doc.write('<table border="1" cellpadding="4" cellspacing="0">');
    doc.write('<thead><tr>');
    const cols = ['#','Preview','Extension','W (px)','H (px)','Alt','Title','Link URL'];
    cols.forEach(c=>doc.write('<th>'+c+'</th>'));
    doc.write('</tr></thead><tbody>');
    rows.forEach(r=>{
      doc.write('<tr>');
      doc.write('<td>'+r.idx+'</td>');
      doc.write('<td><a href="'+r.src+'" target="_blank">'+r.src+'</a></td>');
      doc.write('<td>'+ (r.ext||'—') +'</td>');
      doc.write('<td>'+r.w+'</td>');
      doc.write('<td>'+r.h+'</td>');
      doc.write('<td>'+ (r.alt||'—') +'</td>');
      doc.write('<td>'+ (r.title||'—') +'</td>');
      doc.write('<td>'+(r.parentLink?'<a href="'+r.parentLink+'" target="_blank">'+r.parentLink+'</a>':'—')+'</td>');
      doc.write('</tr>');
    });
    doc.write('</tbody></table>');
    doc.write('</body></html>');
    doc.close();

    /* ----- CSV export handler (runs in the new tab) ----- */
    newWin.document.getElementById('exportCsvBtn').onclick = function(){
      const csv = rowsToCsv(rows);
      const now = new Date();
      const stamp = now.toISOString().replace(/[:.]/g,'-');
      const filename = location.hostname+'-'+stamp+'-images.csv';
      const blob = new Blob([csv],{type:'text/csv;charset=utf-8'});
      const a = newWin.document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      newWin.document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
    };
  }

  /* ---------- 4️⃣ Run it ---------- */
  openResultTab();
})();