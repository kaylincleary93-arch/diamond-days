'use strict';
window.DDVersion='1.5.0-pwa';window.DDNotes=[];window.DDNote=function(message){window.DDNotes.push(String(message).slice(0,300));if(window.DDNotes.length>15)window.DDNotes.shift();try{sessionStorage.setItem('dd-diagnostic-notes',JSON.stringify(window.DDNotes))}catch{}};
window.addEventListener('error',function(e){window.DDNote(e.message||'Resource failed to load');});window.addEventListener('unhandledrejection',function(e){window.DDNote(String(e.reason||'Unexpected error'));});
