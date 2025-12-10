document.getElementById('myForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById('name').value
  };

  fetch('/save', { // URL сервера
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(result => {
    alert('Данные сохранены: ' + result.message);
  })
  .catch(error => {
    console.error('Ошибка:', error);
  });
});