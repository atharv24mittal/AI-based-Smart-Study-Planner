package com.example.backend.controller;

import com.example.backend.model.User;
import com.example.backend.service.DataStore;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/users")
public class UserController {

    @GetMapping
    public List<User> getUsers() {
        return DataStore.users;
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        for (User u : DataStore.users) {
            if (u.getId().equals(id)) {
                u.setEmail(updatedUser.getEmail());
                u.setPassword(updatedUser.getPassword());
                return u;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        DataStore.users.removeIf(u -> u.getId().equals(id));
        return "User deleted";
    }
}