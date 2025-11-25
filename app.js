// ===== Conexão Supabase =====
const supabase = supabase.createClient(
  "https://SEU-PROJETO.supabase.co",
  "SUA_ANON_KEY"
);

// Ele pega os elementos
const loginPage = document.getElementById("login-screen");
const appPage   = document.getElementById("app-screen");
const msgAuth   = document.getElementById("auth-msg");
const lista     = document.getElementById("lista");

// ================================= LOGIN ==================================
document.getElementById("btn-login").onclick = async () => {
    const email = loginEmail.value.trim();
    const pass  = loginPass.value;

    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });

    if(error) return msgAuth.textContent = "❌ " + error.message;

    carregarApp();
};

// ================================= REGISTRO ==================================
document.getElementById("btn-register").onclick = async () => {
    const email = regEmail.value.trim();
    const pass  = regPass.value;
    const pass2 = regPass2.value;

    if(pass !== pass2) return msgAuth.textContent = "⚠ Senhas diferentes";

    const { error } = await supabase.auth.signUp({ email, password: pass });

    if(error) return msgAuth.textContent = "❌ " + error.message;

    msgAuth.textContent = "✔ Registrado! Faça login";
};

// ====== CONTROLE DE TELA ======
const tabs = document.querySelectorAll(".tab");
tabs.forEach(t => t.onclick = () => {
    tabs.forEach(s=>s.classList.remove("active"));
    t.classList.add("active");

    document.querySelectorAll(".tab-content").forEach(e=>e.classList.remove("active"));
    document.getElementById("tab-"+t.dataset.tab).classList.add("active");
});

// ============================ VERIFICA USUÁRIO =============================
async function carregarApp(){
    const { data } = await supabase.auth.getUser();
    if(!data.user){ loginPage.classList.add("active"); return; }

    loginPage.classList.remove("active");
    appPage.classList.add("active");
    listarRestaurantes();
}

// ============================= LISTAR DB ===================================
async function listarRestaurantes(){
    lista.innerHTML = "Carregando...";

    const { data, error } = await supabase.from("restaurantes").select("*");

    if(error) return lista.innerHTML = "Erro ao carregar";

    lista.innerHTML = "";
    data.forEach(r=>{
        let li = document.createElement("li");
        li.textContent = `${r.nome} ⭐${r.avaliacao}`;
        lista.appendChild(li);
    });
}

// =============================== LOGOUT ====================================
logout.onclick = async()=>{
    await supabase.auth.signOut();
    location.reload();
}

carregarApp();
