const API_URL = "https://crosspaymalawilite-backend.onrender.com";
const groupId = 1; // default group for demo

// Load groups
async function loadGroups() {
  const res = await fetch(`${API_URL}/groups`);
  const groups = await res.json();
  const list = document.getElementById("groupList");
  list.innerHTML = "";
  groups.forEach(g => {
    const li = document.createElement("li");
    li.textContent = `${g.name} - ${g.description}`;
    list.appendChild(li);
  });
}

// Create group
document.getElementById("createGroupForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("groupName").value;
  const description = document.getElementById("groupDesc").value;
  await fetch(`${API_URL}/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, description })
  });
  loadGroups();
});

// Load members
async function loadMembers() {
  const res = await fetch(`${API_URL}/groups/${groupId}/members`);
  const members = await res.json();
  const list = document.getElementById("memberList");
  list.innerHTML = "";
  members.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `User ${m.user_id} - ${m.role}`;
    list.appendChild(li);
  });
}

// Add member
document.getElementById("addMemberForm").addEventListener("submit", async e => {
  e.preventDefault();
  const user_id = document.getElementById("memberUserId").value;
  const role = document.getElementById("memberRole").value;
  await fetch(`${API_URL}/groups/${groupId}/members`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, role })
  });
  loadMembers();
});

// Load transactions
async function loadTransactions() {
  const res = await fetch(`${API_URL}/groups/${groupId}/transactions`);
  const txs = await res.json();
  const list = document.getElementById("transactionList");
  list.innerHTML = "";
  txs.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.type} - MWK ${t.amount} (${t.notes})`;
    list.appendChild(li);
  });
}

// Add transaction
document.getElementById("addTransactionForm").addEventListener("submit", async e => {
  e.preventDefault();
  const amount = document.getElementById("amount").value;
  const type = document.getElementById("type").value;
  const notes = document.getElementById("notes").value;
  await fetch(`${API_URL}/groups/${groupId}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: 1, type, amount: parseFloat(amount), notes })
  });
  loadTransactions();
  loadBalance();
});

// Load balance
async function loadBalance() {
  const res = await fetch(`${API_URL}/groups/${groupId}/balance`);
  const data = await res.json();
  document.getElementById("balanceValue").textContent = `MWK ${data.balance}`;
}

// Init
loadGroups();
loadMembers();
loadTransactions();
loadBalance();
