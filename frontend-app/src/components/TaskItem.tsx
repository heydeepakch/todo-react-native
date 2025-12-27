import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function TaskItem({ task, onDelete, onToggle }: any) {
  // Format deadline if it exists
  const formatDeadline = (deadline: string | Date) => {
    if (!deadline) return "No deadline";
    const date = new Date(deadline);
    return date.toLocaleDateString();
  };

  // Get priority label and color
  const getPriorityInfo = (priority: number) => {
    if (!priority) return { label: "Normal", color: "#666" };
    if (priority >= 4) return { label: "High", color: "#ff4444" };
    if (priority >= 3) return { label: "Medium", color: "#ff9800" };
    return { label: "Low", color: "#4caf50" };
  };

  const priorityInfo = getPriorityInfo(task.priority);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, task.completed && styles.completed]}>
        {task.title}
      </Text>
      <Text style={styles.description}>{task.description}</Text>
      
      {/* Deadline */}
      <Text style={styles.deadline}>
        📅 {formatDeadline(task.deadline)}
      </Text>
      
      {/* Priority */}
      <View style={styles.priorityContainer}>
        <Text style={[styles.priority, { color: priorityInfo.color }]}>
          ⭐ Priority: {priorityInfo.label} ({task.priority || 1})
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title={task.completed ? "Undo" : "Complete"} onPress={onToggle} />
        <Button title="Delete" onPress={onDelete} color="#ff4444" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  deadline: {
    fontSize: 13,
    color: "#333",
    marginBottom: 5,
  },
  priorityContainer: {
    marginBottom: 10,
  },
  priority: {
    fontSize: 13,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
});