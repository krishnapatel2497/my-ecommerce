import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const USERS = [
  //{
  //id: 1,
  // name: "Krishna Patel",
  //email: "krishna1997@gmail.com",
  //password: "Krishna@1997",
  //role: "admin",
  //profileCompleted: true,
  //profile: {
  //phone: "9999999999",
  //city: "Surat",
  //state: "Gujarat",
  //bio: "Store owner and admin.",
  // },
  // },
];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("auth_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("registered_users");
      return saved ? JSON.parse(saved) : USERS;
    } catch {
      return USERS;
    }
  });

  const login = (email, password) => {
    const user = registeredUsers.find(
      (u) => u.email === email && u.password === password,
    );
    if (!user) return { success: false, error: "Invalid email or password" };
    const { password: _, ...safeUser } = user;
    setCurrentUser(safeUser);
    localStorage.setItem("auth_user", JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  };

  const register = (name, email, password, role = "customer") => {
    const exists = registeredUsers.find((u) => u.email === email);
    if (exists) return { success: false, error: "Email already registered" };

    if (role === "admin") {
      const adminExists = registeredUsers.find((u) => u.role === "admin");

      if (adminExists && adminExists.profileCompleted) {
        return { success: false, error: "Admin already exists" };
      }
    }

    // profileCompleted: false — forces profile fill on first login
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role,
      profileCompleted: false,
      profile: {
        phone: "",
        city: "",
        state: "",
        bio: "",
      },
    };

    const updated = [...registeredUsers, newUser];
    setRegisteredUsers(updated);
    localStorage.setItem("registered_users", JSON.stringify(updated));

    const { password: _, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    localStorage.setItem("auth_user", JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("auth_user");
  };

  // Called from CompleteProfilePage and ProfilePage edit
  const updateProfile = (profileData) => {
    const updatedUsers = registeredUsers.map((u) => {
      if (u.id !== currentUser.id) return u;

      return {
        ...u,
        profileCompleted: true,
        profile: {
          ...(u.profile || {}), // old data preserve
          ...profileData, // new edited data overwrite only changed fields
        },
      };
    });

    const updatedUser = updatedUsers.find((u) => u.id === currentUser.id);

    setRegisteredUsers(updatedUsers);
    localStorage.setItem("registered_users", JSON.stringify(updatedUsers));

    const safeUser = {
      ...updatedUser,
      password: undefined,
    };

    setCurrentUser(safeUser);
    localStorage.setItem("auth_user", JSON.stringify(safeUser));
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
