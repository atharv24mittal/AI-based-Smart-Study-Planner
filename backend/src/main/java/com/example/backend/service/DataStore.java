package com.example.backend.service;

import com.example.backend.model.Task;
import com.example.backend.model.User;

import java.util.ArrayList;
import java.util.List;

public class DataStore {

    // CENTRAL STORAGE (acts like in-memory DB)
    public static List<Task> tasks = new ArrayList<>();
    public static List<User> users = new ArrayList<>();

    // GET ALL TASKS
    public static List<Task> getTasks() {
        return tasks;
    }

    // ADD TASK
    public static Task addTask(Task task) {
        tasks.add(task);
        return task;
    }

    // UPDATE TASK(EDIT FEATURE)
    public static Task updateTask(Task updatedTask) {
        for (int i = 0; i < tasks.size(); i++) {
            Task t = tasks.get(i);

            if (t.getId().equals(updatedTask.getId())) {
                tasks.set(i, updatedTask);
                return updatedTask;
            }
        }
        return null; // if not found
    }

    // DELETE TASK
    public static void deleteTask(Long id) {
        tasks.removeIf(task -> task.getId().equals(id));
    }
}