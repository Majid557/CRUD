let student = [];
let edit = null;

function openModal(index) {
  edit = (index !== undefined) ? index : null;
  clearErrors();

  if (edit !== null) {
    const s = student[edit];
    document.getElementById('m_id').value    = s.id;
    document.getElementById('m_name').value  = s.name;
    document.getElementById('m_fname').value = s.fname;
    document.getElementById('m_cnic').value  = s.cnic;
    document.getElementById('modalTitle').textContent = 'Edit Student';
    document.getElementById('submitBtn').textContent  = 'Update';
    document.getElementById('m_id').disabled = true;
  } else {
    document.getElementById('m_id').value    = '';
    document.getElementById('m_name').value  = '';
    document.getElementById('m_fname').value = '';
    document.getElementById('m_cnic').value  = '';
    document.getElementById('modalTitle').textContent = 'Add Student';
    document.getElementById('submitBtn').textContent  = 'Save';
    document.getElementById('m_id').disabled = false;
  }

  document.getElementById('modalBg').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('open');
  clearErrors();
}

function clearErrors() {
  ['id', 'name', 'fname', 'cnic'].forEach(function(f) {
    document.getElementById('err_' + f).classList.remove('show');
    document.getElementById('m_' + f).classList.remove('invalid');
  });
}

function showError(field) {
  document.getElementById('err_' + field).classList.add('show');
  document.getElementById('m_' + field).classList.add('invalid');
}

function validate() {
  var id    = document.getElementById('m_id').value.trim();
  var name  = document.getElementById('m_name').value.trim();
  var fname = document.getElementById('m_fname').value.trim();
  var cnic  = document.getElementById('m_cnic').value.trim();
  var ok = true;

  clearErrors();

  if (!id) {
    showError('id'); ok = false;
  } else if (edit === null && student.some(function(s){ return s.id === id; })) {
    showError('id'); ok = false;
  }

  if (!name || !/^[A-Za-z\s]+$/.test(name))  { showError('name');  ok = false; }
  if (!fname || !/^[A-Za-z\s]+$/.test(fname)) { showError('fname'); ok = false; }
  if (!/^\d{5}-\d{7}-\d$/.test(cnic))         { showError('cnic');  ok = false; }

  return ok;
}

function submitModal() {
  if (!validate()) return;

  var _data = {
    id:    document.getElementById('m_id').value.trim(),
    name:  document.getElementById('m_name').value.trim(),
    fname: document.getElementById('m_fname').value.trim(),
    cnic:  document.getElementById('m_cnic').value.trim()
  };

  if (edit === null) {
    student.push(_data);
  } else {
    student[edit] = _data;
    edit = null;
  }

  show();
  closeModal();
}

function show() {
  var table = document.getElementById('tableBody');

  if (student.length === 0) {
    table.innerHTML = '<tr><td colspan="5" class="empty">No students yet. Click "Enter data" to begin.</td></tr>';
    return;
  }

  table.innerHTML = '';
  for (var i = 0; i < student.length; i++) {
    table.innerHTML += `
      <tr>
        <td>${student[i].id}</td>
        <td>${student[i].name}</td>
        <td>${student[i].fname}</td>
        <td>${student[i].cnic}</td>
        <td>
          <div class="action-cell">
            <button class="btn-edit" onclick="editData(${i})">Edit</button>
            <button class="btn-del"  onclick="deletedata(${i})">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }
}

function deletedata(index) {
  student.splice(index, 1);
  show();
}

function editData(index) {
  openModal(index);
}
