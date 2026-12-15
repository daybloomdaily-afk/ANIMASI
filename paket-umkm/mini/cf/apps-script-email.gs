// Pengirim email gratis lewat Gmail toko (Google Apps Script).
// Ditempel di script.google.com (login Gmail TOKO, bukan pribadi), lalu Deploy > Web app.
// Worker mini-apps POST ke URL web app ini: {kunci, to, subject, html}.
// KUNCI di bawah harus sama dengan secret EMAIL_KUNCI di Worker. Jangan commit kunci asli.
const KUNCI = 'GANTI_KUNCI';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.kunci !== KUNCI) return ContentService.createTextOutput('tolak');
  MailApp.sendEmail({ to: d.to, subject: d.subject, htmlBody: d.html, name: 'Usaha Digital Id' });
  return ContentService.createTextOutput('ok');
}

// Jalankan sekali dari editor (pilih "tes" > Run) untuk kasih izin + kirim email tes ke Gmail toko ini.
function tes() {
  MailApp.sendEmail({ to: Session.getActiveUser().getEmail(), subject: 'Tes email toko', htmlBody: 'Kalau ini masuk, pengirim email sudah jalan ✅', name: 'Usaha Digital Id' });
}
