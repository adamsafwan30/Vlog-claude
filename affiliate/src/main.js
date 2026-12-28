const v=new URLSearchParams(location.search).get('v');window.VID=v;import('/videos/'+v+'/scenes.js').catch(e=>console.error('SCN '+e.stack));
