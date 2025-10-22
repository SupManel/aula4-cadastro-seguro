let users = [];
let nextId = 1;

function addUser(user) {
  const toSave = { id: nextId++, ...user };
  users.push(toSave);
  return toSave;
}

function findByUsername(username) {
  return users.find((u) => u.username === username);
}

module.exports = { addUser, findByUsername };
