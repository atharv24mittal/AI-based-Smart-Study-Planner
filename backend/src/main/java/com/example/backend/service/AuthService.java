package com.example.backend.service;

import com.example.backend.model.User;

import java.util.List;

public class AuthService {

    // Use central DataStore (IMPORTANT)
    private static List<User> users = DataStore.users;

    // REGISTER USER
    public boolean register(User user) {

        // check if user already exists
        for (User u : users) {
            if (u.getEmail().equalsIgnoreCase(user.getEmail())) {
                return false; // already exists
            }
        }

        // assign unique ID
        user.setId(System.currentTimeMillis());

        users.add(user);
        return true;
    }

    // LOGIN USER
    public boolean login(User user) {
        for (User u : users) {
            if (u.getEmail().equalsIgnoreCase(user.getEmail()) &&
                    u.getPassword().equals(user.getPassword())) {
                return true;
            }
        }
        return false;
    }

    // GET ALL USERS (used by admin)
    public List<User> getAllUsers() {
        return users;
    }
}