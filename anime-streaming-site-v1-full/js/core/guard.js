function protect(role){
const u=JSON.parse(localStorage.getItem('user'));
if(!u||ROLE_LEVEL[u.role]<ROLE_LEVEL[role])location.href='/login.html';
}