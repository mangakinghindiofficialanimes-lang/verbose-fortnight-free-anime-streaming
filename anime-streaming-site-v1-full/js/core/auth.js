function login(){
const u=username.value,p=password.value;
const user=USERS.find(x=>x.username===u&&x.password===p);
if(!user)return alert('Invalid login');
localStorage.setItem('user',JSON.stringify(user));
location.href='dashboards/'+user.role.toLowerCase().replace(' ','-')+'.html';
}
function logout(){
localStorage.removeItem('user');
location.href='/index.html';
}