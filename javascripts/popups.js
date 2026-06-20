document.addEventListener('DOMContentLoaded', function() {
  const openTickets = document.querySelectorAll('.buy-tickets');
  const popupTickets = document.getElementById('popup-tickets');
  const openAnketa = document.querySelectorAll('.open-anketa');
  const popupAnketa = document.getElementById('popup-anketa');
  
if (openTickets.length && popupTickets) {
  openTickets.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      popupTickets.classList.add('active');
      popupTickets.querySelectorAll('.form-note').forEach(function(note) {
        note.classList.remove('sended');
      });
    });
  });
}

if (openAnketa.length && popupAnketa) {
  openAnketa.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      popupAnketa.classList.add('active');
      popupAnketa.querySelectorAll('.form-note').forEach(function(note) {
        note.classList.remove('sended');
      });
    });
  });
}

  function closepopup(popup) {
    if (popup) {
      popup.addEventListener('click', function(e) {
        if (e.target === popup) {
          popup.classList.remove('active');
        }
      });
    }
  }

  closepopup(popupTickets);
  closepopup(popupAnketa);
  
  const counterSpan = document.querySelector('.counter-input');
  const counterButtons = document.querySelectorAll('.counter-btn');
  let count = 1;

  counterButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      if (btn.textContent === '-' && count > 1) {
        count--;
      } else if (btn.textContent === '+') {
        count++;
      }
      if (counterSpan) {
        counterSpan.textContent = count;
      }
    });
  });
  
  const sendButtons = document.querySelectorAll('.send');
  sendButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const container = btn.closest('.popup-container');
      const overlay = btn.closest('.popup-overlay');
      const formNote = container?.querySelector('.form-note');
      
      if (formNote) {
        formNote.classList.add('sended');
      }
      setTimeout(function() {
        if (overlay) {
          overlay.classList.remove('active');
        }
      }, 2500);
    });
  });
});