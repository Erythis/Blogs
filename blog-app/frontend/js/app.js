async function loadPosts() {
 const r = await fetch(API + '/posts', { headers: authHeaders() });
 posts = await r.json();
 renderList();
}

async function savePost(post) {
 await fetch(API + '/posts', {
  method: 'POST',
  headers: authHeaders(),
  body: JSON.stringify(post)
 });
 loadPosts();
}
