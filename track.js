/* Meta Pixel for soldhaka.com. The ID lives only here; leave it empty to switch tracking off.
   Lead    = a reservation action: WhatsApp request sent, "Call to Reserve" tapped, or "Message us on WhatsApp" tapped
   Contact = any other phone or WhatsApp tap
   Never pass names, phone numbers or other guest details to fbq(). */
(function(){
  var ID='1197596336076683';
  window.solTrack=function(){};
  if(!/^\d{10,20}$/.test(ID)) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('set','autoConfig',false,ID); /* no automatic reading of buttons and page details */
  fbq('init',ID);fbq('track','PageView');
  var once={};
  window.solTrack=function(name,data){
    var k=name+JSON.stringify(data||{});if(once[k]) return;once[k]=1; /* one of each per page view, so repeat taps don't inflate results */
    fbq(/^(Lead|Contact|ViewContent)$/.test(name)?'track':'trackCustom',name,data||{});
  };
  if(/^\/menu\//.test(location.pathname)) solTrack('ViewContent',{content_name:'Menu'});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,#open-menu');if(!a) return;
    var h=a.getAttribute('href')||'';
    if(a.id==='open-menu') solTrack('ViewContent',{content_name:'Menu'});
    else if(a.classList.contains('res-call-btn')) solTrack('Lead',{method:'call'});
    else if(a.classList.contains('res-chat-btn')) solTrack('Lead',{method:'whatsapp_chat'});
    else if(/^tel:/.test(h)) solTrack('Contact',{method:'call'});
    else if(/wa\.me\//.test(h)) solTrack('Contact',{method:'whatsapp'});
  },true);
})();
