// ═══════════════════════════════════════════
// KSIT Library Portal — Page Renderers (Part 2)
// Dashboard, Seats, Fines, AI, Contact
// ═══════════════════════════════════════════

// ═══════════════════════════════════════════
// STUDENT DASHBOARD
// ═══════════════════════════════════════════

function renderDashboard() {
  const totalFine = STUDENT.borrowedBooks.reduce((s,b)=>s+(b.fine||0),0);
  document.getElementById('page-dashboard').innerHTML = `
  <section class="section">
    <div class="container">
      <div class="section-label">Overview</div>
      <h1 class="section-title">Student Dashboard</h1>
      
      <!-- Profile -->
      <div class="profile-card reveal">
        <div class="profile-avatar">${STUDENT.name.split(' ').map(n=>n[0]).join('')}</div>
        <div class="profile-info">
          <h2>${STUDENT.name}</h2>
          <p>${STUDENT.usn} • ${STUDENT.dept} • Semester ${STUDENT.sem}</p>
        </div>
        <div class="profile-stats">
          <div class="ps-stat"><span class="ps-num">${STUDENT.stats.booksRead}</span><span>Volumes Read</span></div>
          <div class="ps-stat"><span class="ps-num">${STUDENT.stats.hoursSpent}</span><span>Hours</span></div>
          <div class="ps-stat"><span class="ps-num">${STUDENT.stats.streak}</span><span>Day Streak</span></div>
        </div>
      </div>

      <!-- Analytics Row -->
      <div class="analytics-row">
        <div class="analytics-card reveal">
          <div class="ac-val">${STUDENT.borrowedBooks.length}</div>
          <div class="ac-label">Borrowed</div>
        </div>
        <div class="analytics-card reveal anim-delay-1">
          <div class="ac-val">${STUDENT.borrowedBooks.filter(b=>b.daysLeft<0).length}</div>
          <div class="ac-label">Overdue</div>
        </div>
        <div class="analytics-card reveal anim-delay-2">
          <div class="ac-val">₹${totalFine}</div>
          <div class="ac-label">Outstanding Fine</div>
        </div>
        <div class="analytics-card reveal anim-delay-3">
          <div class="ac-val">${State.wishlist.length}</div>
          <div class="ac-label">Saved Items</div>
        </div>
      </div>

      <div class="dashboard-grid">
        <!-- Borrowed Books -->
        <div class="dash-section reveal">
          <h3 class="dash-section-title">Current Borrowings</h3>
          <div class="borrowed-list">
            ${STUDENT.borrowedBooks.length === 0 ? '<p class="text-secondary text-sm">No items currently borrowed.</p>' : STUDENT.borrowedBooks.map(b=>`
            <div class="borrowed-item">
              <div class="borrowed-info">
                <h4>${b.title}</h4>
                <p class="text-xs text-secondary">By ${b.author}</p>
                <div class="due-row">
                  <span class="badge ${b.daysLeft<0?'badge-unavailable':b.daysLeft<=3?'badge-reserved':'badge-available'}">
                    ${b.daysLeft<0?`${Math.abs(b.daysLeft)} days overdue`:b.daysLeft===0?'Due today':`Due in ${b.daysLeft} days`}
                  </span>
                  ${b.fine>0?`<span class="text-xs" style="color:var(--text-muted)">Fine: ₹${b.fine}</span>`:''}
                </div>
              </div>
              <div class="borrowed-actions">
                <button class="btn-ghost btn-sm" onclick="showToast('Renewal successful.','success')">Renew</button>
              </div>
            </div>`).join('')}
          </div>
        </div>

        <!-- Reading History -->
        <div class="dash-section reveal anim-delay-2">
          <h3 class="dash-section-title">Reading History</h3>
          <div class="history-list">
            ${STUDENT.readingHistory.map(h=>`
            <div class="history-item">
              <div class="history-info">
                <h4>${h.title}</h4>
                <p class="text-xs text-secondary">Returned: ${h.returnedOn}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- Wishlist -->
      ${State.wishlist.length>0?`
      <div class="dash-section reveal mt-16">
        <h3 class="dash-section-title">Saved Items</h3>
        <div class="books-grid-4">
          ${BOOKS.filter(b=>State.wishlist.includes(b.id)).map(b=>bookCard(b,true)).join('')}
        </div>
      </div>`:''}
    </div>
  </section>`;
  setTimeout(()=>observeReveal(),100);
}

// ═══════════════════════════════════════════
// SEAT RESERVATION
// ═══════════════════════════════════════════

let selectedSeat = null;
let currentFloor = 0;

function renderSeats() {
  document.getElementById('page-seats').innerHTML = `
  <section class="section">
    <div class="container">
      <div class="section-label">Workspace</div>
      <h1 class="section-title">Seat Reservation</h1>
      
      <div class="seat-wrap reveal mt-8">
        <div class="seat-legend">
          <span class="legend-item"><span class="seat-dot" style="background:transparent;border:1px solid var(--border-medium)"></span> Available</span>
          <span class="legend-item"><span class="seat-dot" style="background:var(--border-medium)"></span> Occupied</span>
          <span class="legend-item"><span class="seat-dot" style="background:var(--clr-sandstone)"></span> Reserved</span>
        </div>
        <div class="tab-bar" style="justify-content:center;">
          ${SEATS.floors.map((f,i)=>`<button class="tab-btn ${i===0?'active':''}" onclick="switchFloor(${i},this)">${f}</button>`).join('')}
        </div>
        <div class="seat-map" id="seat-map"></div>
        <div id="seat-confirm" class="seat-confirm-bar" style="display:none; margin-top: 32px;">
          <span>Seat Selected: <strong>${currentFloor===0?'Ground Floor':currentFloor===1?'First Floor':'Second Floor'} - No. <span id="selected-seat-num">—</span></strong></span>
          <div style="display:flex;gap:16px;">
            <button class="btn-ghost" style="color:var(--bg-primary)" onclick="cancelSeatSelection()">Cancel</button>
            <button class="btn-primary" style="background:var(--bg-primary);color:var(--text-primary);border-color:var(--bg-primary)" onclick="confirmSeat()">Confirm</button>
          </div>
        </div>
      </div>
    </div>
  </section>`;

  window.switchFloor = function(i, btn) {
    currentFloor = i;
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    cancelSeatSelection();
    renderSeatMap();
  };
  window.confirmSeat = function() {
    if (!selectedSeat) return;
    reserveSeat(selectedSeat);
    selectedSeat = null;
    document.getElementById('seat-confirm').style.display='none';
  };
  window.cancelSeatSelection = function() {
    if (selectedSeat) {
      const s = document.querySelector(`.seat[data-num="${selectedSeat}"]`);
      if (s) { s.classList.remove('selecting'); }
    }
    selectedSeat = null;
    document.getElementById('seat-confirm').style.display='none';
  };
  renderSeatMap();
}

function renderSeatMap() {
  const layout = SEATS.layout[0]; 
  const map = document.getElementById('seat-map');
  if (!map) return;
  map.innerHTML = '';

  layout.forEach(table => {
    const tableWrap = document.createElement('div');
    tableWrap.className = 'study-table-wrap reveal';

    const tableEl = document.createElement('div');
    tableEl.className = `study-table ${table.type}`;
    tableEl.innerHTML = `<strong>${table.id}</strong><br><span style="font-size:0.65rem;margin-top:2px;">${table.label}</span>`;

    const seatsRow1 = document.createElement('div');
    seatsRow1.className = 'seats-row';
    const seatsRow2 = document.createElement('div');
    seatsRow2.className = 'seats-row';

    // Split seats into two rows (top and bottom of table)
    const mid = Math.ceil(table.seats.length / 2);
    table.seats.forEach(([num, status], idx) => {
      const seat = document.createElement('div');
      seat.className = `seat ${status}`;
      seat.dataset.num = num;
      seat.title = `Seat ${num} — ${status}`;
      seat.innerHTML = `${num}`;
      if (status === 'available') {
        seat.onclick = () => selectSeat(num, seat);
      }
      if (idx < mid) seatsRow1.appendChild(seat);
      else seatsRow2.appendChild(seat);
    });

    tableWrap.appendChild(seatsRow1);
    tableWrap.appendChild(tableEl);
    tableWrap.appendChild(seatsRow2);
    map.appendChild(tableWrap);
  });
}

function selectSeat(num, el) {
  if (selectedSeat) { document.querySelector(`.seat[data-num="${selectedSeat}"]`)?.classList.remove('selecting'); }
  selectedSeat = num;
  el.classList.add('selecting');
  document.getElementById('selected-seat-num').textContent = num;
  document.getElementById('seat-confirm').style.display='flex';
}

// ═══════════════════════════════════════════
// FINE CALCULATOR
// ═══════════════════════════════════════════

function renderFines() {
  document.getElementById('page-fines').innerHTML = `
  <section class="section">
    <div class="container fine-container">
      <div class="fine-card reveal">
        <div class="section-label">Account</div>
        <h1 class="section-title" style="margin-bottom:var(--space-12)">Fine Calculator</h1>
        
        <div class="fine-form">
          <div class="form-group">
            <label>Number of Books</label>
            <input type="number" id="fine-books" class="form-input" value="1" min="1" max="5" oninput="calcFine()">
          </div>
          <div class="form-group" style="margin-top:var(--space-4)">
            <label>Overdue Days</label>
            <div class="fine-slider-row">
              <input type="range" id="fine-days-range" class="fine-range" min="0" max="60" value="0" oninput="document.getElementById('fine-days').value=this.value;calcFine()">
              <input type="number" id="fine-days" class="form-input fine-input-sm" value="0" min="0" max="60" oninput="document.getElementById('fine-days-range').value=this.value;calcFine()">
            </div>
          </div>
        </div>
        
        <div class="fine-result" id="fine-result">
          <div class="fine-result-label">Calculated Fine</div>
          <div class="fine-result-num">₹<span id="fine-amount">0</span></div>
          <div class="fine-breakdown" id="fine-breakdown">
            <p class="text-muted text-sm">Policy: ₹${FINE_RATE} per day, per book (Max ₹150 per book).</p>
          </div>
        </div>
        
        <div style="display:flex;gap:16px;justify-content:center;margin-top:var(--space-8)">
          <button class="btn-primary" onclick="showToast('Redirecting to payment portal...','info')">Settle Dues</button>
          <button class="btn-outline" onclick="showToast('Receipt generated.','success')">Download Receipt</button>
        </div>
      </div>
    </div>
  </section>`;

  window.calcFine = function() {
    const days = parseInt(document.getElementById('fine-days').value) || 0;
    const books = parseInt(document.getElementById('fine-books').value) || 1;
    const perBook = Math.min(days * FINE_RATE, 150);
    const total = perBook * books;
    document.getElementById('fine-amount').textContent = total;
  };
}

// ═══════════════════════════════════════════
// AI ASSISTANT
// ═══════════════════════════════════════════

let chatHistory = [];

function renderAI() {
  document.getElementById('page-ai').innerHTML = `
  <section class="section">
    <div class="container ai-container">
      <div class="section-label text-center">Support</div>
      <h1 class="section-title text-center">Library Assistant</h1>
      
      <div class="chat-wrap reveal mt-8">
        <div class="chat-messages" id="chat-messages">
          <div class="chat-msg ai-msg">
            <div class="msg-avatar">AI</div>
            <div class="msg-bubble">${formatAIMsg(AI_RESPONSES.default)}</div>
          </div>
        </div>
        <div class="chat-input-row">
          <input type="text" id="chat-input" class="chat-input" placeholder="Type your inquiry here..." onkeydown="if(event.key==='Enter')sendMsg(this.value)">
          <button class="chat-send-btn" onclick="sendMsg(document.getElementById('chat-input').value)">Send</button>
        </div>
      </div>
    </div>
  </section>`;

  window.sendMsg = function(msg) {
    msg = msg.trim();
    if (!msg) return;
    const input = document.getElementById('chat-input');
    if (input) input.value = '';
    appendMsg(msg, 'user');
    showTyping();
    setTimeout(() => {
      hideTyping();
      const resp = getAIResponse(msg);
      appendMsg(resp, 'ai');
    }, 1200 + Math.random()*800);
  };
}

function formatAIMsg(text) {
  return text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>').replace(/•/g,'&bull;');
}

function appendMsg(text, sender) {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}-msg`;
  div.innerHTML = sender === 'ai'
    ? `<div class="msg-avatar">AI</div><div class="msg-bubble">${formatAIMsg(text)}</div>`
    : `<div class="msg-bubble user-bubble">${text}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const div = document.createElement('div');
  div.id = 'typing-indicator';
  div.className = 'chat-msg ai-msg';
  div.innerHTML = `<div class="msg-avatar">AI</div><div class="msg-bubble text-secondary">Typing...</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function hideTyping() {
  document.getElementById('typing-indicator')?.remove();
}

function getAIResponse(msg) {
  const m = msg.toLowerCase();
  
  // 1. Timings / Schedule
  if (m.includes('time') || m.includes('timing') || m.includes('hour') || m.includes('open') || m.includes('clos') || m.includes('schedule') || m.includes('when')) {
    return AI_RESPONSES.timings;
  }
  
  // 2. Location & Navigation (Moved up to prevent 'book' keyword from triggering recommendation prematurely)
  if (m.includes('where') || m.includes('find') || m.includes('locat') || m.includes('floor') || m.includes('journal') || m.includes('shelf') || m.includes('section') || m.includes('map') || m.includes('room')) {
    return AI_RESPONSES.locate;
  }
  
  // 3. Renewal / Fines
  if (m.includes('renew') || m.includes('return') || m.includes('extend') || m.includes('due') || m.includes('overdue') || m.includes('fine') || m.includes('late')) {
    return AI_RESPONSES.renewal;
  }
  
  // 4. Recommendations / Suggest (Generic match on 'book' placed below specific queries)
  if (m.includes('recommend') || m.includes('suggest') || m.includes('book') || m.includes('read') || m.includes('dsa') || m.includes('python') || m.includes('course') || m.includes('reference') || m.includes('subject') || m.includes('novel')) {
    return AI_RESPONSES.recommend;
  }
  
  // 5. Greetings / General Help
  if (m.includes('hello') || m.startsWith('hi') || m.includes('hey') || m.includes('greetings') || m.includes('morning') || m.includes('evening') || m.includes('help') || m.includes('who are you')) {
    return AI_RESPONSES.default;
  }
  
  return `I understand you are inquiring about **"${msg}"**. I am currently programmed with specific KSIT campus library guidelines.\n\nCould you please clarify if you're looking for:\n• Library **timings & schedules**\n• **Book recommendations**\n• Book **renewal & fines**\n• **Resource & floor locations**\n\nAlternatively, you can browse these sections directly using the main navigation bar!`;
}

// ═══════════════════════════════════════════
// CONTACT / SUPPORT
// ═══════════════════════════════════════════

function renderContact() {
  document.getElementById('page-contact').innerHTML = `
  <section class="section">
    <div class="container">
      <div class="section-label">Inquiries</div>
      <h1 class="section-title">Contact & Support</h1>
      
      <div class="contact-grid mt-16">
        <!-- Info Cards -->
        <div class="contact-info reveal">
          <div class="contact-card">
            <h4>General Inquiries</h4>
            <p>library@ksit.edu.in</p>
            <p class="text-muted">Responses within 24 business hours.</p>
          </div>
          <div class="contact-card">
            <h4>Telephone</h4>
            <p>+91 80 2843 2400</p>
            <p class="text-muted">Available Mon–Sat, 8:30 AM – 4:00 PM.</p>
          </div>
          <div class="contact-card">
            <h4>Location</h4>
            <p>Block A, K. S. Institute of Technology</p>
            <p class="text-muted">14/5 Raghuvanahalli, Kanakapura Road, Bengaluru – 560109</p>
          </div>
        </div>
        
        <!-- Forms -->
        <div class="contact-forms reveal anim-delay-1">
          <div class="tab-bar">
            <button class="tab-btn active" onclick="switchFormTab(0,this)">Contact Form</button>
            <button class="tab-btn" onclick="switchFormTab(1,this)">Feedback</button>
          </div>
          <div id="contact-form-content">
            <form class="contact-form" onsubmit="submitForm(event,'contact')">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" required class="form-input">
              </div>
              <div class="form-group">
                <label>USN / Email</label>
                <input type="text" required class="form-input">
              </div>
              <div class="form-group">
                <label>Inquiry Type</label>
                <select class="form-input">
                  <option>Book Inquiry</option>
                  <option>Fine / Fees</option>
                  <option>Membership Issue</option>
                  <option>Other</option>
                </select>
              </div>
              <div class="form-group" style="margin-top:24px;">
                <label>Message</label>
                <textarea class="form-input form-textarea" required></textarea>
              </div>
              <button type="submit" class="btn-primary w-full mt-8">Submit Inquiry</button>
            </form>
          </div>
        </div>
      </div>

      <!-- FAQ -->
      <div class="faq-section reveal mt-32">
        <div class="section-label">Information</div>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <div class="faq-list">
          ${[
            {q:'What is the borrowing limit for students?',a:'Students are permitted to borrow up to 3 volumes simultaneously. Faculty members have a limit of 6 volumes.'},
            {q:'What is the standard borrowing duration?',a:'Volumes may be kept for a period of 14 days. Renewals are permitted twice, provided there is no pending waitlist.'},
            {q:'What is the overdue fine policy?',a:'A fine of ₹5 per day per volume is applied for delayed returns, capped at a maximum of ₹150 per volume.'},
            {q:'Is remote access available for digital archives?',a:'Yes. All enrolled students have full remote access to digital resources, including IEEE and Springer journals, via the Digital Archive section.'}
          ].map((f,i)=>`
          <div class="faq-item" onclick="toggleFAQ(${i})">
            <div class="faq-question">
              <span>${f.q}</span>
              <span class="faq-arrow" id="faq-arrow-${i}">+</span>
            </div>
            <div class="faq-answer" id="faq-answer-${i}">${f.a}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;

  window.toggleFAQ = function(i) {
    const ans = document.getElementById(`faq-answer-${i}`);
    const arr = document.getElementById(`faq-arrow-${i}`);
    const open = ans.classList.contains('open');
    document.querySelectorAll('.faq-answer').forEach(a=>a.classList.remove('open'));
    document.querySelectorAll('.faq-arrow').forEach(a=>a.textContent='+');
    if (!open) { ans.classList.add('open'); arr.textContent='−'; }
  };

  window.switchFormTab = function(i, btn) {
    document.querySelectorAll('.form-tab').forEach(b=>b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    const content = document.getElementById('contact-form-content');
    if (i === 0) {
      content.innerHTML = `<form class="contact-form" onsubmit="submitForm(event,'contact')">
        <div class="form-group"><label>Full Name</label><input type="text" required class="form-input"></div>
        <div class="form-group"><label>USN / Email</label><input type="text" required class="form-input"></div>
        <div class="form-group"><label>Inquiry Type</label><select class="form-input"><option>Book Inquiry</option><option>Fine / Fees</option><option>Membership</option><option>Other</option></select></div>
        <div class="form-group" style="margin-top:24px;"><label>Message</label><textarea class="form-input form-textarea" required></textarea></div>
        <button type="submit" class="btn-primary w-full mt-8">Submit Inquiry</button>
      </form>`;
    } else {
      content.innerHTML = `<form class="contact-form" onsubmit="submitForm(event,'feedback')">
        <div class="form-group"><label>Name (Optional)</label><input type="text" class="form-input"></div>
        <div class="form-group"><label>Department</label><select class="form-input"><option>CSE</option><option>ECE</option><option>Mechanical</option><option>Civil</option><option>Other</option></select></div>
        <div class="form-group" style="margin-top:24px;"><label>Feedback</label><textarea class="form-input form-textarea" required></textarea></div>
        <button type="submit" class="btn-primary w-full mt-8">Submit Feedback</button>
      </form>`;
    }
  };

  window.submitForm = function(e, type) {
    e.preventDefault();
    showToast(type==='contact'?'Inquiry submitted successfully.':'Feedback received. Thank you.', 'success');
  };

  setTimeout(()=>observeReveal(),100);
}
