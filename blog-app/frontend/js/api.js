const API = 'http://localhost:3000/api';

function authHeaders() {
 return {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer ' + localStorage.getItem('token')
 };
}
