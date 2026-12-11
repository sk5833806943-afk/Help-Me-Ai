
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#101827">
<title>Help-Me-Ai</title>

<style>
*{box-sizing:border-box}
body{
 margin:0;background:#0b1220;color:#fff;
 font-family:Arial,sans-serif;
}
header{
 padding:15px;background:#111e32;
 display:flex;align-items:center;justify-content:space-between;
 border-bottom:1px solid #293b55;
 position:sticky;top:0;z-index:5;
}
.logo{font-size:22px;font-weight:bold;color:#38e0a5}
.logo span{color:white}
button{cursor:pointer}
.menu{
 background:#20334d;color:white;border:0;
 padding:10px 14px;border-radius:10px;
}
.container{max-width:900px;margin:auto;padding:20px}
.welcome{text-align:center;padding:28px 10px}
.welcome h1{font-size:30px}
.welcome h1 span{color:#38e0a5}
.welcome p{color:#a9bad0;line-height:1.6}
.cards{
 display:grid;grid-template-columns:repeat(2,1fr);
 gap:13px;margin-top:20px;
}
.card{
 background:#17263c;border:1px solid #30445f;
 padding:18px 14px;border-radius:16px;
 color:white;text-align:left;min-height:125px;
}
.card:active{transform:scale(.97)}
.card .emoji{font-size:28px}
.card h3{margin:12px 0 7px}
.card p{font-size:12px;color:#a9bad0;line-height:1.5}
.chat{display:none;margin-top:20px;padding-bottom:15px}
.chat.show{display:block}
.message{margin:14px 0;display:flex}
.message.user{justify-content:flex-end}
.bubble{
 max-width:88%;padding:13px 15px;
 background:#1c304b;border-radius:15px;
 line-height:1.6;white-space:pre-wrap;
 overflow-wrap:anywhere;
}
.user .bubble{background:#087c60}
.ai .bubble{background:#1c304b}
.composer{
 position:sticky;bottom:0;
 background:#101b2d;padding:12px;
 border-top:1px solid #30445f;
}
.inputbox{
 max-width:900px;margin:auto;
 display:flex;gap:8px;
 background:#1b2b42;border:1px solid #3b526e;
 padding:8px;border-radius:15px;
}
textarea{
 flex:1;resize:none;background:transparent;
 border:0;outline:0;color:white;
 padding:10px;min-width:0;font-size:15px;
}
.send{
 background:#38e0a5;color:#062318;
 border:0;border-radius:12px;
 padding:0 17px;font-size:20px;font-weight:bold;
}
.send:disabled{opacity:.5;cursor:not-allowed}
.small{text-align:center;color:#8da1bb;font-size:11px;margin:9px}
.section-title{color:#a9bad0;font-size:13px;margin-top:28px}
.sidebar{
 display:none;position:fixed;inset:0 auto 0 0;
 width:270px;max-width:85vw;background:#101e33;
 padding:20px;z-index:10;
 box-shadow:0 0 0 100vw #0008;
 overflow-y:auto;
}
.sidebar.open{display:block}
.sidebar button{
 display:block;width:100%;padding:14px;
 margin:8px 0;text-align:left;
 color:white;background:#1b2b42;
 border:0;border-radius:10px;
}
.close{background:#a83e4a!important}
#language{
 background:#20334d;color:white;border:0;
 padding:9px;border-radius:9px;
}
.status{font-size:12px;color:#8da1bb;text-align:center;margin:8px}
@media(max-width:480px){
 .container{padding:14px}
 .welcome h1{font-size:25px}
 .card{padding:14px 11px}
 .cards{gap:9px}
 .logo{font-size:19px}
}
</style>
</head>

<body>

<header>
 <button class="menu" onclick="openMenu()">☰</button>
 <div class="logo">Help-<span>Me-Ai</span> ✨</div>
 <select id="language" onchange="changeLanguage()">
  <option value="hi">हिंदी</option>
  <option value="en">English</option>
 </select>
</header>

<div class="sidebar" id="sidebar">
 <h2 class="logo">Help-Me-Ai</h2>
 <button onclick="newChat()">＋ नई चैट</button>
 <button onclick="quick('मुझे पढ़ाई में मदद करो')">📚 Study Assistant</button>
 <button onclick="quick('मुझे एक ऐप बनाने में मदद करो')">🛠 Project Maker</button>
 <button onclick="quick('मुझे HTML CSS JavaScript सिखाओ')">💻 Coding Help</button>
 <button onclick="quick('मुझे भाषा अनुवाद में मदद करो')">🌐 Translator</button>
 <button onclick="newChat()">🗑 Clear Chat</button>
 <button class="close" onclick="closeMenu()">बंद करें ✕</button>
</div>

<main class="container">

 <section class="welcome" id="welcome">
  <div style="font-size:45px">🤖</div>
  <h1>नमस्ते! मैं <span>Help-Me-Ai</span> हूँ</h1>
  <p>
   आपका अपना स्मार्ट AI असिस्टेंट।<br>
   पढ़ाई करें, प्रोजेक्ट बनाएं और कोडिंग सीखें।
  </p>
 </section>

 <div id="cards">
  <div class="section-title">आप क्या करना चाहते हैं?</div>
  <div class="cards">

   <button class="card" onclick="quick('मुझे पढ़ाई में मदद करो')">
    <div class="emoji">📚</div>
    <h3>Study Assistant</h3>
    <p>किसी भी विषय को आसान भाषा में सीखें।</p>
   </button>

   <button class="card" onclick="quick('मुझे एक ऐप बनाने में स्टेप बाय स्टेप मदद करो')">
    <div class="emoji">🚀</div>
    <h3>Project Maker</h3>
    <p>अपना प्रोजेक्ट चरण-दर-चरण बनाएं।</p>
   </button>

   <button class="card" onclick="quick('मुझे HTML CSS और JavaScript सिखाओ')">
    <div class="emoji">💻</div>
    <h3>Coding Help</h3>
    <p>HTML, CSS और JavaScript सीखें।</p>
   </button>

   <button class="card" onclick="quick('मुझे अंग्रेजी से हिंदी अनुवाद में मदद करो')">
    <div class="emoji">🌐</div>
    <h3>Translator</h3>
    <p>हिंदी और अंग्रेजी में सहायता लें।</p>
   </button>

   <button class="card" onclick="quick('मेरे लिए एक स्टडी टाइम टेबल बनाओ')">
    <div class="emoji">📅</div>
    <h3>Study Planner</h3>
    <p>अपनी पढ़ाई का टाइम टेबल बनाएं।</p>
   </button>

   <button class="card" onclick="quick('मुझे कंप्यूटर के बारे में सिखाओ')">
    <div class="emoji">🧠</div>
    <h3>Learn Anything</h3>
    <p>नए विषय और नई स्किल सीखें।</p>
   </button>

  </div>
 </div>

 <div class="chat" id="chat">
  <div id="messages"></div>
 </div>

</main>

<div class="composer">
 <form class="inputbox" id="form">
  <textarea id="question" rows="1"
   maxlength="4000"
   placeholder="यहाँ अपना सवाल लिखें..."></textarea>
  <button class="send" id="sendButton" type="submit">➤</button>
 </form>
 <div class="small">Help-Me-Ai • आपका स्मार्ट AI असिस्टेंट</div>
 <div class="status" id="status">AI सर्वर से कनेक्शन तैयार है</div>
</div>

<script>
const API_URL = "https://help-me-ai-vp37.onrender.com/api/chat";

const chat = document.getElementById("chat");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const cards = document.getElementById("cards");
const question = document.getElementById("question");
const sendButton = document.getElementById("sendButton");
const statusText = document.getElementById("status");

let sending = false;

function openMenu(){
 document.getElementById("sidebar").classList.add("open");
}

function closeMenu(){
 document.getElementById("sidebar").classList.remove("open");
}

function newChat(){
 messages.innerHTML = "";
 chat.classList.remove("show");
 welcome.style.display = "block";
 cards.style.display = "block";
 question.value = "";
 statusText.textContent = "नई चैट शुरू करें";
 closeMenu();
}

function addMessage(text,type){
 const row = document.createElement("div");
 row.className = "message " + type;

 const bubble = document.createElement("div");
 bubble.className = "bubble";
 bubble.textContent = text;

 row.appendChild(bubble);
 messages.appendChild(row);
 row.scrollIntoView({behavior:"smooth",block:"nearest"});

 return row;
}

function quick(text){
 if(sending) return;
 question.value = text;
 sendQuestion();
 closeMenu();
}

async function sendQuestion(){
 const q = question.value.trim();

 if(!q || sending) return;

 if(q.length > 4000){
  addMessage("कृपया 4000 अक्षरों से छोटा सवाल लिखें।","ai");
  return;
 }

 welcome.style.display = "none";
 cards.style.display = "none";
 chat.classList.add("show");

 addMessage(q,"user");
 question.value = "";

 sending = true;
 sendButton.disabled = true;
 statusText.textContent = "Help-Me-Ai जवाब तैयार कर रहा है...";

 const typing = addMessage("⏳ जवाब तैयार हो रहा है...","ai");

 try{
  const response = await fetch(API_URL,{
   method:"POST",
   headers:{
    "Content-Type":"application/json"
   },
   body:JSON.stringify({
    message:q
   })
  });

  const data = await response.json();

  typing.remove();

  if(!response.ok){
   throw new Error(data.error || "सर्वर से जवाब नहीं मिला।");
  }

  if(!data.reply){
   throw new Error("AI ने खाली जवाब भेजा।");
  }

  addMessage(data.reply,"ai");
  statusText.textContent = "AI सर्वर कनेक्ट है ✓";

 }catch(error){
  typing.remove();

  addMessage(
   "माफ़ कीजिए, अभी जवाब नहीं मिल पाया।\n\nसमस्या: " +
   error.message +
   "\n\nइंटरनेट कनेक्शन और Render सर्वर जाँचें।",
   "ai"
  );

  statusText.textContent = "कनेक्शन में समस्या";
  console.error("Chat Error:",error);

 }finally{
  sending = false;
  sendButton.disabled = false;
  question.focus();
 }
}

document.getElementById("form").addEventListener("submit",function(e){
 e.preventDefault();
 sendQuestion();
});

function changeLanguage(){
 const lang = document.getElementById("language").value;

 question.placeholder =
  lang === "en"
  ? "Type your question here..."
  : "यहाँ अपना सवाल लिखें...";
}

question.addEventListener("keydown",function(e){
 if(e.key === "Enter" && !e.shiftKey){
  e.preventDefault();
  sendQuestion();
 }
});
</script>

</body>
</html>

