const form = document.querySelector("#guestForm");
const list = document.querySelector("#commentList");
const count = document.querySelector("#commentCount");
const status = document.querySelector("#formStatus");
const KEY = "pubgGuestbookComments";

function readComments() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
function renderComments() {
  const comments = readComments();
  count.textContent = comments.length;
  list.replaceChildren();
  if (comments.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "目前還沒有留言，成為第一位留言的玩家吧！";
    list.append(empty);
    return;
  }
  comments.slice().reverse().forEach((comment) => {
    const card = document.createElement("article");
    card.className = "comment-item";
    const name = document.createElement("strong");
    name.textContent = comment.nickname;
    const meta = document.createElement("small");
    meta.textContent = `${comment.level} · ${comment.favorite} · ${comment.date}`;
    const message = document.createElement("p");
    message.textContent = comment.message;
    card.append(name, meta, message);
    list.append(card);
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const comments = readComments();
  comments.push({
    nickname: String(data.get("nickname")).trim(),
    level: String(data.get("level")),
    favorite: String(data.get("favorite")),
    message: String(data.get("message")).trim(),
    date: new Date().toLocaleDateString("zh-TW")
  });
  try {
    localStorage.setItem(KEY, JSON.stringify(comments));
    form.reset();
    status.textContent = "留言成功！感謝你分享戰場心得。";
    renderComments();
  } catch {
    status.textContent = "無法儲存留言，請檢查瀏覽器的儲存空間設定。";
  }
});
renderComments();
