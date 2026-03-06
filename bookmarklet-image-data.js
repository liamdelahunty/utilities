javascript:(function(){
  function loadOnce(tag, url, id){
    if (document.getElementById(id)) return Promise.resolve();
    return new Promise(function(resolve,reject){
      var el = document.createElement(tag);
      el.id = id;
      if (tag === 'link'){
        el.rel = 'stylesheet';
        el.href = url;
      } else {
        el.src = url;
        el.async = true;
      }
      el.onload = resolve;
      el.onerror = reject;
      document.head.appendChild(el);
    });
  }

  Promise.all([
    loadOnce('link','https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css','bm-bootstrap-css'),
    loadOnce('script','https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js','bm-bootstrap-js')
  ]).then(init).catch(function(e){alert('Failed to load Bootstrap: '+e);});

  function init(){
    var old = document.getElementById('bm-img-list-modal');
    if(old) old.remove();

    var rows = [];
    document.querySelectorAll('img').forEach(function(img,i){
      var src   = img.currentSrc || img.src || '';
      var w     = img.naturalWidth  || img.width  || '';
      var h     = img.naturalHeight || img.height || '';
      var alt   = img.alt || '';
      var title = img.title || '';
      var parentLink = '';
      if (img.closest('a')){
        parentLink = img.closest('a').href || '';
      }

      var ext = '';
      try{
        var urlObj = new URL(src, location.href);
        var innerUrlEncoded = urlObj.searchParams.get('url');
        var candidatePath;
        if (innerUrlEncoded){
          var innerUrl = decodeURIComponent(innerUrlEncoded);
          candidatePath = new URL(innerUrl, location.href).pathname;
        }else{
          candidatePath = urlObj.pathname;
        }
        var filename = candidatePath.split('/').pop(); 
        if (filename && filename.includes('.')){
          ext = filename.substring(filename.lastIndexOf('.')+1).toLowerCase();
        }
      }catch(e){
      }

      rows.push({idx:i+1, src, ext, w, h, alt, title, parentLink});
    });

    var table = `
<table class="table table-sm table-hover align-middle">
  <thead class="table-light">
    <tr>
      <th>#</th>
      <th>Preview</th>
      <th>URL</th>
      <th>Extension</th>
      <th>W&nbsp;(px)</th>
      <th>H&nbsp;(px)</th>
      <th>Alt</th>
      <th>Title</th>
      <th>Link&nbsp;URL</th>
    </tr>
  </thead>
  <tbody>
    ${rows.map(r=>`
    <tr>
      <td>${r.idx}</td>
      <td><img src="${r.src}" style="max-height:40px; max-width:80px;" loading="lazy"></td>
      <td><a href="${r.src}" target="_blank" rel="noopener noreferrer">${r.src}</a></td>
      <td>${r.ext || '—'}</td>
      <td>${r.w}</td>
      <td>${r.h}</td>
      <td>${r.alt}</td>
      <td>${r.title}</td>
      <td>${r.parentLink ? `<a href="${r.parentLink}" target="_blank" rel="noopener noreferrer">${r.parentLink}</a>` : '—'}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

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

    function exportCsv(){
      const csvContent = rowsToCsv(rows);
      const urlParts = location.href
        .replace(/^https?:\/\//, '')
        .replace(/[?#].*/, '')
        .split(/[\/\.]/)
        .filter(p => p.length > 0);
      const baseName = urlParts.join('-');
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const isoStamp = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
      const fileName = `${baseName}-${isoStamp}-images.csv`;
      const blob = new Blob([csvContent],{type:'text/csv;charset=utf-8;'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    var modalHtml = `
<div class="modal fade" id="bm-img-list-modal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-xl modal-dialog-scrollable">
    <div class="modal-content mt-0 pt-0">
      <div class="modal-header bg-primary text-white">
        <h5 class="modal-title">Images found on this page (${rows.length})</h5>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body p-3">
        ${table}
      </div>
      <div class="modal-footer d-flex justify-content-between">
        <button class="btn btn-outline-success btn-sm" id="bm-export-csv">Export CSV</button>
        <small class="text-muted">Created by Liam Delahunty</small>
      </div>
    </div>
  </div>
</div>`;

    var wrapper = document.createElement('div');
    wrapper.innerHTML = modalHtml;
    document.body.appendChild(wrapper);

    var modalEl = document.getElementById('bm-img-list-modal');
    var bmModal = new bootstrap.Modal(modalEl,{backdrop:'static'});
    bmModal.show();

    document.getElementById('bm-export-csv').addEventListener('click',exportCsv);
  }
})();