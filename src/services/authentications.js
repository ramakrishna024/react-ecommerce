// Get all users
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

// Save all users
export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// Get current logged-in user
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};

// Set/update current logged-in user
export const setCurrentUser = (user) => {
  localStorage.setItem("currentUser", JSON.stringify(user));
};

// Remove current logged-in user (logout)
export const removeCurrentUser = () => {
  localStorage.removeItem("currentUser");
};

// Update user details
export const updateUser = (updatedUser) => {
  let users = getUsers();
  users = users.map(u => u.email === updatedUser.email ? updatedUser : u);
  saveUsers(users);
  setCurrentUser(updatedUser);
};
