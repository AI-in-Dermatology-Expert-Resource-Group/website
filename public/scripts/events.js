(() => {
  const events=[...document.querySelectorAll('#hackathons li')];
  const day=86400000;
  function filter(){
    const now=new Date();
    const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    events.forEach(e=>{e.hidden=Date.parse(e.dataset.end)<today||Date.parse(e.dataset.start)>=today+365*day});
    document.getElementById('no-events').hidden=events.some(e=>!e.hidden);
  }
  const stamp=d=>d.toISOString().slice(0,19).replace(/[-:]/g,'')+'Z';
  const escape=text=>text.replaceAll(',','\\,');
  events.forEach(e=>{
    const a=e.querySelector('a');
    const title=a.textContent.trim();
    const id=title.replace(/\W+/g,'-').toLowerCase();
    const start=e.dataset.start.replaceAll('-','');
    const end=stamp(new Date(Date.parse(e.dataset.end)+day)).slice(0,8);
    const place=e.querySelector('p').textContent.split(' · ')[0];
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AAD AI ERG//Hackathons//EN','BEGIN:VEVENT',
      'UID:'+id+'-'+start+'@aiderg.org','DTSTAMP:'+stamp(new Date()),'DTSTART;VALUE=DATE:'+start,
      'DTEND;VALUE=DATE:'+end,'SUMMARY:'+escape(title),'LOCATION:'+escape(place),'URL:'+a.href,
      'END:VEVENT','END:VCALENDAR',''].map(line=>line.replace(/(.{68})(?=.)/g,'$1\r\n ')).join('\r\n');
    const link=document.createElement('a');
    link.textContent='Save date ↓';
    link.setAttribute('aria-label','Download calendar file for '+title);
    link.className='calendar';
    link.download=id+'.ics';
    link.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
    e.append(link);
  });
  filter();
  window.addEventListener('pageshow',filter);
})();
