const LINKS={
youtube:[
'https://youtube.com/@example1',
'https://youtube.com/@example2',
'https://youtube.com/@example3'
],
telegramMain:'https://t.me/your_main_channel',
telegramSupport:'https://t.me/your_support_chat'
};
function renderLinks(){
const d=document.getElementById('links');
LINKS.youtube.forEach(l=>d.innerHTML+=`<a href='${l}' target='_blank'>▶ YouTube</a>`);
d.innerHTML+=`<a href='${LINKS.telegramMain}' target='_blank'>📢 Telegram</a>`;
d.innerHTML+=`<a href='${LINKS.telegramSupport}' target='_blank'>💬 Support</a>`;
}