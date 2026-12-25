
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={[
          styles.title,
          task.completed === 1 && styles.done
        ]}>
          {task.title}
        </Text>

        <Text style={styles.description}>
          {task.description || 'Không có mô tả'}
        </Text>

        <Text style={styles.status}>
          {task.completed === 1 ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.completeButton}
          onPress={() => onToggle(task)}
        >
          <Text style={styles.buttonText}>
            {task.completed === 1 ? 'Bỏ chọn' : 'Hoàn thành'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(task)}
        >
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  content: {
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172554',
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  description: {
    color: '#64748b',
    marginTop: 6,
  },
  status: {
    color: '#2563eb',
    marginTop: 8,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  completeButton: {
    backgroundColor: '#15803d',
    padding: 9,
    borderRadius: 7,
  },
  editButton: {
    backgroundColor: '#2563eb',
    padding: 9,
    borderRadius: 7,
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    padding: 9,
    borderRadius: 7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});