// Browser demonstration of MediTrack with made-up people. Nothing is sent or stored.
(function () {
  var data;
  function fresh() {
    return {
      doctors: [{ id: 'DOC-001', name: 'Dr. Demo Hanna', dept: 'Cardiology', phone: '+251-900-000001' }],
      patients: [{ id: 'TG-2026-001', name: 'Demo Patient A', age: 45, gender: 'Female', phone: '+251-900-000002' }],
      records: [{ id: 'MR-2026-CAR-001', date: '2026-12-25', patient: 'TG-2026-001', doctor: 'DOC-001', diagnosis: 'Routine checkup', treatment: 'Continue exercise' }],
      appointments: []
    };
  }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function filled(o, keys) { return keys.every(function (k) { return String(o[k]).trim() !== ''; }); }

  // Each check returns the reason for refusing, or '' if the entry can be saved.
  function checkDoctor(d, s) {
    if (!/^DOC-\d{3}$/.test(d.id)) return 'Doctor ID must look like DOC-002.';
    if (byId(s.doctors, d.id)) return 'That Doctor ID is already registered.';
    return filled(d, ['name', 'dept', 'phone']) ? '' : 'Fill in every field.';
  }
  function checkPatient(p, s) {
    if (!/^TG-\d{4}-\d{3}$/.test(p.id)) return 'Patient ID must look like TG-2026-002.';
    if (byId(s.patients, p.id)) return 'That Patient ID is already registered.';
    if (!/^\d+$/.test(p.age) || Number(p.age) > 120) return 'Age must be a whole number from 0 to 120.';
    return filled(p, ['name', 'gender', 'phone']) ? '' : 'Fill in every field.';
  }
  function checkRecord(r, s) {
    if (!/^MR-\d{4}-[A-Z]{3}-\d{3}$/.test(r.id)) return 'Record ID must look like MR-2026-MAL-001.';
    if (byId(s.records, r.id)) return 'That Record ID already exists.';
    if (!byId(s.patients, r.patient)) return 'No patient has that ID.';
    if (!byId(s.doctors, r.doctor)) return 'No doctor has that ID.';
    return filled(r, ['date', 'diagnosis', 'treatment']) ? '' : 'Fill in every field.';
  }
  function checkAppointment(a, s) {
    if (!byId(s.patients, a.patient)) return 'No patient has that ID.';
    if (!byId(s.doctors, a.doctor)) return 'No doctor has that ID.';
    if (!a.time) return 'Choose a time.';
    var taken = s.appointments.some(function (b) { return b.status === 'BOOKED' && b.doctor === a.doctor && b.time === a.time; });
    return taken ? 'Doctor slot unavailable.' : '';
  }
  function sortedByName(list) {
    return list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  if (typeof module !== 'undefined') {
    module.exports = { fresh: fresh, checkDoctor: checkDoctor, checkPatient: checkPatient, checkRecord: checkRecord, checkAppointment: checkAppointment, sortedByName: sortedByName };
    return;
  }

  var L = window.Lab, $ = L.$;
  var search = '';

  function rows(id, list) {
    var body = $(id);
    body.textContent = '';
    list.forEach(function (values) {
      var row = document.createElement('tr');
      values.forEach(function (value) {
        var cell = document.createElement('td');
        if (value && value.nodeType) cell.appendChild(value); else cell.textContent = value;
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
  }

  function cancelButton(a, i) {
    if (a.status !== 'BOOKED') return '';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'app-btn small';
    b.id = 'm-cancel-' + i;
    b.textContent = 'Cancel';
    b.addEventListener('click', function () { a.status = 'CANCELLED'; render(); });
    return b;
  }

  function render() {
    var doctor = function (d) { return [d.id, d.name, d.dept, d.phone]; };
    rows('m-doctor-rows', data.doctors.filter(function (d) { return d.id.indexOf(search) >= 0; }).map(doctor));
    rows('m-doctor-sorted', sortedByName(data.doctors).map(doctor));
    rows('m-patient-rows', data.patients.map(function (p) { return [p.id, p.name, p.age, p.gender, p.phone]; }));
    rows('m-record-rows', data.records.map(function (r) { return [r.id, r.date, r.patient, r.doctor, r.diagnosis, r.treatment]; }));
    rows('m-appt-rows', data.appointments.map(function (a, i) { return [a.doctor, a.patient, a.time, a.status, cancelButton(a, i)]; }));
    L.text('m-n-patients', String(data.patients.length));
    L.text('m-n-doctors', String(data.doctors.length));
    L.text('m-n-records', String(data.records.length));
    L.text('m-n-appts', String(data.appointments.filter(function (a) { return a.status === 'BOOKED'; }).length));
  }

  var PAGES = ['dashboard', 'patients', 'doctors', 'records', 'appointments'];
  function show(page) {
    PAGES.forEach(function (name) {
      $('m-page-' + name).hidden = name !== page;
      $('m-nav-' + name).setAttribute('aria-current', name === page ? 'page' : 'false');
    });
  }

  function value(id) { return $(id).value.trim(); }

  // Wires one form: read it, check it, then save or explain the refusal.
  function form(id, read, check, save) {
    $(id).addEventListener('submit', function (e) {
      e.preventDefault();
      var entry = read(), problem = check(entry, data);
      var message = $(id + '-msg');
      message.className = 'app-msg ' + (problem ? 'bad' : 'good');
      if (problem) { message.textContent = 'Not saved. ' + problem; return; }
      save(entry);
      message.textContent = 'Saved.';
      e.target.reset();
      render();
    });
  }

  PAGES.forEach(function (name) { $('m-nav-' + name).addEventListener('click', function () { show(name); }); });

  $('m-login').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!value('m-email') || !$('m-pass').value) { L.text('m-login-msg', 'Enter an email and any password.'); return; }
    $('m-login').hidden = true;
    $('m-app').hidden = false;
    $('m-pass').value = '';
    $('m-code').value = '';
    L.text('m-login-msg', '');
    show('records');
  });
  $('m-logout').addEventListener('click', function () { $('m-login').hidden = false; $('m-app').hidden = true; });

  form('m-doctor', function () {
    return { id: value('m-doc-id'), name: value('m-doc-name'), dept: value('m-doc-dept'), phone: value('m-doc-phone') };
  }, checkDoctor, function (d) { data.doctors.push(d); });
  form('m-patient', function () {
    return { id: value('m-pat-id'), name: value('m-pat-name'), age: value('m-pat-age'), gender: value('m-pat-gender'), phone: value('m-pat-phone') };
  }, checkPatient, function (p) { data.patients.push(p); });
  form('m-record', function () {
    return { id: value('m-rec-id'), date: value('m-rec-date'), patient: value('m-rec-patient'), doctor: value('m-rec-doctor'), diagnosis: value('m-rec-diag'), treatment: value('m-rec-treat') };
  }, checkRecord, function (r) { data.records.push(r); });
  form('m-appt', function () {
    return { doctor: value('m-appt-doctor'), patient: value('m-appt-patient'), time: value('m-appt-time'), status: 'BOOKED' };
  }, checkAppointment, function (a) { data.appointments.push(a); });

  $('m-search-go').addEventListener('click', function () { search = value('m-search').toUpperCase(); render(); });

  // The demonstration starts from a clean screen each time.
  L.resetDemo = function () {
    data = fresh();
    search = '';
    Array.prototype.forEach.call(document.querySelectorAll('.med form'), function (f) { f.reset(); });
    Array.prototype.forEach.call(document.querySelectorAll('.med .app-msg'), function (m) { m.textContent = ''; });
    $('m-search').value = '';
    $('m-login').hidden = false;
    $('m-app').hidden = true;
    show('records');
    render();
  };
  L.resetDemo();
})();
