const send = document.getElementById('send');
const source = document.getElementById('source');
const attachment = document.getElementById('attachment');
const locationLabel = document.getElementById('location');
const statusLine = document.getElementById('demo-status');

send.disabled = false;
send.addEventListener('click', () => {
  const showAttachment = attachment.hidden;
  source.hidden = showAttachment;
  attachment.hidden = !showAttachment;
  locationLabel.textContent = showAttachment ? 'Mac / Chat' : 'iPad / Markup';
  send.textContent = showAttachment ? 'Replay ↺' : 'Done ✓';
  statusLine.textContent = showAttachment ? 'Feedback.png is attached to your draft.' : 'Ready to send to your Mac.';
});
