javascript:(function(){
  // Remove any existing modal
  var oldModal = document.getElementById('bookmarklet-modal');
  if(oldModal) oldModal.remove();

  function getMetaContent(name) {
    var el = document.querySelector('meta[name="'+name+'"]');
    return el ? el.content : '';
  }
  function getCanonical() {
    var link = document.querySelector('link[rel="canonical"]');
    return link ? link.href : location.href;
  }

  var info = [
    { label: 'URL', value: location.href },
    { label: 'Title', value: document.title },
    { label: 'Description', value: getMetaContent('description') },
    { label: 'Canonical', value: getCanonical() }
  ].filter(item => item.label !== 'Description' || item.value); // Only show description if available

  // Modal HTML/CSS
  var modal = document.createElement('div');
  modal.id = 'bookmarklet-modal';
  modal.innerHTML = `
    <style>
      #bookmarklet-modal {
        position: fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.35); z-index:2147483647;
        display:flex; align-items:center; justify-content:center;
      }
      #bookmarklet-modal-content {
        background:#fff; border-radius:8px; padding:32px 24px 24px 24px; min-width:400px; box-shadow:0 8px 32px rgba(0,0,0,0.2); max-width:90vw; max-height:90vh; overflow:auto;
      }
      #bookmarklet-modal-content h2 { margin-top:0; margin-bottom:20px; font-size:1.3em; }
      #bookmarklet-modal-table {
        display: grid; grid-template-columns: max-content 1fr; gap:16px 24px; align-items: center;
      }
      #bookmarklet-modal-table label { font-weight: bold; }
      #bookmarklet-modal-table input {
        width:100%; font-size:1em; padding:6px 8px; border:1px solid #bbb; border-radius:4px;
        background:#f5f5f5;
      }
      #bookmarklet-modal-close {
        position:absolute; right:38px; top:28px; background:transparent; border:none; font-size:1.5em; cursor:pointer;
      }
      @media (max-width:600px) {
        #bookmarklet-modal-content { min-width:0; padding:16px; }
        #bookmarklet-modal-close { right:18px; top:14px; }
      }
    </style>
    <div id="bookmarklet-modal-content">
      <button id="bookmarklet-modal-close" title="Close">&times;</button>
      <h2>Page Info</h2>
      <form id="bookmarklet-modal-table" onsubmit="return false;">
        ${info.map(item => `
          <label for="bmf-${item.label.toLowerCase()}">${item.label}</label>
          <input type="text" id="bmf-${item.label.toLowerCase()}" readonly value="${item.value.replace(/"/g, '&quot;')}" onclick="this.select()">
        `).join('')}
      </form>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('bookmarklet-modal-close').onclick = function(){
    modal.remove();
  };
  // Allow closing on Escape
  modal.tabIndex = -1;
  modal.focus();
  modal.onkeydown = function(e){
    if(e.key==="Escape"){ modal.remove(); }
  };
})();