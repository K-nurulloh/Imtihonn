const input = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const list = document.getElementById('itemList');

addButton.addEventListener('click', function () {
  const text = input.value.trim();

  if (text === '') {
    alert('Iltimos matn kiriting');
    return;
  }

  const li = document.createElement('li');

  const textSpan = document.createElement('span');
  textSpan.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.className = 'delete-btn';

  deleteButton.addEventListener('click', function () {
    li.remove();
  });

  li.appendChild(textSpan);
  li.appendChild(deleteButton);
  list.appendChild(li);

  input.value = '';
});