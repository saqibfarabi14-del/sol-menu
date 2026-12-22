/* SOL guest feedback → Google Sheets. Deploy as Web app: Execute as "Me", access "Anyone". */
var SHEET_ID = '1LixlSdKOxDuINoBQT8QOb24P8ibchQge8lRcsYHbEXI';

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.website) return reply({ ok: true }); // bot trap
    var overall = rating(d.overall);
    if (!overall) return reply({ ok: false });
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      SpreadsheetApp.openById(SHEET_ID).getSheets()[0].appendRow([
        Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm'),
        overall, rating(d.food), rating(d.service), rating(d.ambience),
        /^\d{4}-\d{2}-\d{2}$/.test(d.visit) ? d.visit : '',
        text(d.loved, 1500), text(d.improve, 1500), text(d.name, 100), text(d.contact, 120),
        d.consent === 'Yes' ? 'Yes' : 'No'
      ]);
    } finally { lock.releaseLock(); }
    return reply({ ok: true });
  } catch (err) { return reply({ ok: false }); }
}
function rating(v) { v = Number(v); return v >= 1 && v <= 5 ? Math.round(v) : ''; }
// A leading apostrophe stops guest text being run as a formula and keeps +880 numbers intact
function text(v, max) { v = String(v || '').trim().slice(0, max); return /^[=+\-@\t\r0]/.test(v) ? "'" + v : v; }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
