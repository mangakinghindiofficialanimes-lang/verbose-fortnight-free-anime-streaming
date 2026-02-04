function logActivity(a){
const u=JSON.parse(localStorage.getItem('user'))||{username:'Guest',role:'User'};
const l=JSON.parse(localStorage.getItem('activityLogs'))||[];
l.unshift({user:u.username,role:u.role,action:a,time:new Date().toLocaleString()});
localStorage.setItem('activityLogs',JSON.stringify(l));
}