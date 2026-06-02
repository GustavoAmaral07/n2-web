let posts = [];
let users = [];

async function loadData() {
    let respostaPosts = await fetch('https://jsonplaceholder.typicode.com/posts');
    let respostaUsers = await fetch('https://jsonplaceholder.typicode.com/users');

    posts = await respostaPosts.json();
    users = await respostaUsers.json();

    renderPosts();
    renderUsers();
}

function renderPosts() {
    let lista = document.getElementById('posts-list');
    lista.innerHTML = '';

    for (let i = 0; i < posts.length; i++) {
        lista.innerHTML += `
        <li>
            <div class="item-text">
                <strong>${posts[i].title}</strong>
                <span>${posts[i].body}</span>
            </div>

            <div class="item-actions">
                <button class="btn-edit" onclick="editPost(${i})">
                    Editar
                </button>

                <button class="btn-delete" onclick="removePost(${i})">
                    Remover
                </button>
            </div>
        </li>`;
    }
}

function renderUsers() {
    let lista = document.getElementById('users-list');
    lista.innerHTML = '';

    for (let i = 0; i < users.length; i++) {
        lista.innerHTML += `
        <li>
            <div class="item-text">
                <strong>${users[i].name}</strong>
                <span>${users[i].email}</span>
            </div>

            <div class="item-actions">
                <button class="btn-edit" onclick="editUser(${i})">
                    Editar
                </button>

                <button class="btn-delete" onclick="removeUser(${i})">
                    Remover
                </button>
            </div>
        </li>`;
    }
}

function addPost() {
    let title = document.getElementById('post-title').value;
    let body = document.getElementById('post-body').value;

    if (title == '' || body == '') {
        alert('Preencha os campos');
        return;
    }

    posts.unshift({
        title: title,
        body: body
    });

    renderPosts();
}

function addUser() {
    let name = document.getElementById('user-name').value;
    let email = document.getElementById('user-email').value;

    if (name == '' || email == '') {
        alert('Preencha os campos');
        return;
    }

    users.unshift({
        name: name,
        email: email
    });

    renderUsers();
}

function editPost(i) {
    let title = prompt('Novo título', posts[i].title);
    let body = prompt('Novo conteúdo', posts[i].body);

    if (title && body) {
        posts[i].title = title;
        posts[i].body = body;
        renderPosts();
    }
}

function editUser(i) {
    let name = prompt('Novo nome', users[i].name);
    let email = prompt('Novo email', users[i].email);

    if (name && email) {
        users[i].name = name;
        users[i].email = email;
        renderUsers();
    }
}

function removePost(i) {
    posts.splice(i, 1);
    renderPosts();
}

function removeUser(i) {
    users.splice(i, 1);
    renderUsers();
}

loadData();