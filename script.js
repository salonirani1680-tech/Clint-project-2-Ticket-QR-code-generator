// State Management
let tickets = JSON.parse(localStorage.getItem('event_tickets')) || [];
let qrCodeInstance = null;
let activeTicket = null;

// DOM Elements
const ticketForm = document.getElementById('ticketForm');
const eventNameInput = document.getElementById('eventName');
const attendeeNameInput = document.getElementById('attendeeName');
const attendeeEmailInput = document.getElementById('attendeeEmail');
const ticketTypeSelect = document.getElementById('ticketType');

const badgeEventName = document.getElementById('badgeEventName');
const badgeAttendeeName = document.getElementById('badgeAttendeeName');
const badgeAttendeeEmail = document.getElementById('badgeAttendeeEmail');
const badgeTicketType = document.getElementById('badgeTicketType');
const badgeTicketId = document.getElementById('badgeTicketId');
const qrcodeContainer = document.getElementById('qrcode');

const printTicketBtn = document.getElementById('printTicketBtn');
const downloadQrBtn = document.getElementById('downloadQrBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const exportCsvBtn = document.getElementById('exportCsvBtn');
const ticketTableBody = document.getElementById('ticketTableBody');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderTable();
});

// Helper: Unique ID Generator
function generateTicketId() {
  return 'TCK-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Event: Create Ticket
ticketForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const ticketData = {
    id: generateTicketId(),
    eventName: eventNameInput.value.trim(),
    attendeeName: attendeeNameInput.value.trim(),
    email: attendeeEmailInput.value.trim(),
    type: ticketTypeSelect.value,
    createdAt: new Date().toLocaleString()
  };

  // Add to local state and persistence
  tickets.push(ticketData);
  localStorage.setItem('event_tickets', JSON.stringify(tickets));

  // Render Preview and Table
  displayTicketBadge(ticketData);
  renderTable();

  // Reset form
  ticketForm.reset();
});

// Function: Display Badge Preview & QR Code
function displayTicketBadge(ticket) {
  activeTicket = ticket;

  badgeEventName.textContent = ticket.eventName;
  badgeAttendeeName.textContent = ticket.attendeeName;
  badgeAttendeeEmail.textContent = ticket.email;
  badgeTicketType.textContent = ticket.type;
  badgeTicketId.textContent = `ID: ${ticket.id}`;

  // Clear previous QR code
  qrcodeContainer.innerHTML = '';

  // Data encoded in QR: JSON Payload string
  const qrPayload = JSON.stringify({
    ticketId: ticket.id,
    event: ticket.eventName,
    name: ticket.attendeeName,
    type: ticket.type
  });

  // Generate QR Code via QRCode.js
  qrCodeInstance = new QRCode(qrcodeContainer, {
    text: qrPayload,
    width: 128,
    height: 128,
    colorDark: "#2c3e50",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  // Enable buttons
  printTicketBtn.disabled = false;
  downloadQrBtn.disabled = false;
}

// Function: Render Tickets Log Table
function renderTable() {
  ticketTableBody.innerHTML = '';

  if (tickets.length === 0) {
    ticketTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#95a5a6;">No tickets generated yet.</td></tr>`;
    return;
  }

  tickets.forEach((t, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${t.id}</strong></td>
      <td>${t.eventName}</td>
      <td>${t.attendeeName}</td>
      <td><span class="badge-type">${t.type}</span></td>
      <td>${t.createdAt}</td>
      <td>
        <button class="btn btn-secondary" onclick="viewTicket(${index})" style="padding: 4px 8px; font-size:0.8rem;">View</button>
        <button class="btn btn-danger" onclick="deleteTicket(${index})" style="padding: 4px 8px; font-size:0.8rem;">Delete</button>
      </td>
    `;
    ticketTableBody.appendChild(row);
  });
}

// Global functions for inline action buttons
window.viewTicket = function(index) {
  displayTicketBadge(tickets[index]);
};

window.deleteTicket = function(index) {
  if (confirm('Are you sure you want to delete this ticket record?')) {
    tickets.splice(index, 1);
    localStorage.setItem('event_tickets', JSON.stringify(tickets));
    renderTable();
  }
};

// Event: Print Badge
printTicketBtn.addEventListener('click', () => {
  window.print();
});

// Event: Download QR Code Image
downloadQrBtn.addEventListener('click', () => {
  const img = qrcodeContainer.querySelector('img');
  if (img && img.src) {
    const link = document.createElement('a');
    link.href = img.src;
    link.download = `QR_${activeTicket.id}.png`;
    link.click();
  } else {
    // Canvas fallback if img element isn't directly created yet
    const canvas = qrcodeContainer.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `QR_${activeTicket.id}.png`;
      link.click();
    }
  }
});

// Event: Clear All Tickets
clearAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear ALL saved tickets? This action cannot be undone.')) {
    tickets = [];
    localStorage.removeItem('event_tickets');
    renderTable();
    printTicketBtn.disabled = true;
    downloadQrBtn.disabled = true;
  }
});

// Event: Export to CSV Worker Function
exportCsvBtn.addEventListener('click', () => {
  if (tickets.length === 0) {
    alert('No data available to export.');
    return;
  }

  let csvContent = "data:text/csv;charset=utf-8,Ticket ID,Event Name,Attendee Name,Email,Type,Created At\n";

  tickets.forEach(t => {
    const row = `"${t.id}","${t.eventName}","${t.attendeeName}","${t.email}","${t.type}","${t.createdAt}"`;
    csvContent += row + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `tickets_export_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});