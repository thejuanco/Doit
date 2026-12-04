
import {
  Alert,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"
import { useEffect, useState } from "react"

import FormModal from "./FormModal"
import {
  addTask, deleteTask, loadTasks, toggleTask,
  type TaskDraft, type TaskItem
} from "../storage/tasks"
import TaskHeader from "../components/TaskHeader"

export default function Task() {

  const [openModal, setOpenModal] = useState(false)

  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [loadFailed, setLoadFailed] = useState(false)

  const refreshTasks = () => {
    try {
      setTasks(loadTasks())
      setLoadFailed(false)
    } catch {
      setLoadFailed(true)
    }
  }

  useEffect(() => {
    refreshTasks()
  }, [])

  // Agregar una nueva tarea
  const handleAddTask = (draft: TaskDraft) => {
    try {
      const newTask = addTask(draft)
      setTasks(previousTasks => [newTask, ...previousTasks])
      return true
    } catch {
      Alert.alert('No se pudo guardar la tarea', 'Inténtalo de nuevo.')
      return false
    }
  }

  // Cambiar estado de una tarea
  const handleToggleTask = (id: number) => {
    try {
      toggleTask(id)
    } catch {
      Alert.alert('No se pudo actualizar la tarea', 'Inténtalo de nuevo.')
      return
    }
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Eliminar tarea
  const handleDeleteTask = (id: number) => {
    try {
      deleteTask(id)
    } catch {
      Alert.alert('No se pudo eliminar la tarea', 'Inténtalo de nuevo.')
      return
    }
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
  }

  const renderTask = ({ item }: { item: TaskItem }) => (
    <View style={styles.taskCard}>

      <TouchableOpacity
        style={[
          styles.checkbox,
          item.completed && styles.checkboxCompleted
        ]}
        onPress={() => handleToggleTask(item.id)}
      >
        {item.completed && (
          <Text style={styles.checkText}>✓</Text>
        )}
      </TouchableOpacity>

      <View style={styles.taskInfo}>
        <Text
          style={[
            styles.taskTitle,
            item.completed && styles.completedText
          ]}
        >
          {item.title}
        </Text>

        {item.content.length > 0 && (
          <Text style={styles.taskDescription}>
            {item.content}
          </Text>
        )}

        <Text style={styles.taskDate}>
          {item.date.toLocaleDateString()}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => handleDeleteTask(item.id)}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>

    </View>
  )

  if (loadFailed) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No se pudieron cargar las tareas.</Text>
        <TouchableOpacity onPress={refreshTasks}>
          <Text>Reintentar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>

      <TaskHeader setOpenModal={setOpenModal} />

      <View style={styles.listContainer}>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Mis tareas
          </Text>

          <Text style={styles.taskCount}>
            {tasks.length} tareas
          </Text>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderTask}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>
                No hay tareas todavía
              </Text>

              <Text style={styles.emptyDescription}>
                Agrega una nueva tarea para comenzar a organizarte.
              </Text>
            </View>
          }
        />

      </View>

      <FormModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        onSaveTask={handleAddTask}
      />

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FC'
  },

  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 25
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#172033'
  },

  taskCount: {
    fontSize: 12,
    color: '#98A2B3'
  },

  listContent: {
    paddingBottom: 30,
    flexGrow: 1
  },

  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEF0F4'
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#D0D5DD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13
  },

  checkboxCompleted: {
    backgroundColor: '#5844EB',
    borderColor: '#5844EB'
  },

  checkText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13
  },

  taskInfo: {
    flex: 1
  },

  taskTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#172033'
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: '#98A2B3'
  },

  taskDescription: {
    fontSize: 13,
    color: '#8791A2',
    marginTop: 5,
    lineHeight: 19
  },

  taskDate: {
    fontSize: 11,
    color: '#ADB5C2',
    marginTop: 9
  },

  deleteButton: {
    padding: 8,
    marginLeft: 5
  },

  deleteText: {
    color: '#A0A7B4',
    fontSize: 16
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 50
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#344054',
    marginBottom: 8
  },

  emptyDescription: {
    fontSize: 13,
    color: '#98A2B3',
    textAlign: 'center',
    lineHeight: 20
  }
})
