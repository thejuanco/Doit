
import { useState } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  ScrollView
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

import type { TaskDraft } from "../storage/tasks"

interface FormModalProps {
  openModal: boolean
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>
  onSaveTask: (task: TaskDraft) => boolean
}

export default function FormModal({
  openModal,
  setOpenModal,
  onSaveTask
}: FormModalProps) {

  const [task, setTask] = useState({
    title: '',
    content: ''
  })

  const handleClose = () => {
    setOpenModal(false)
  }

  const handleSave = () => {
    if (!task.title.trim()) return

    const saved = onSaveTask({
      title: task.title.trim(),
      content: task.content.trim(),
    })
    if (!saved) return

    setTask({
      title: '',
      content: ''
    })

    setOpenModal(false)
  }

  return (
    <Modal
      visible={openModal}
      animationType="slide"
      transparent
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior="padding"
        >
          <SafeAreaView style={styles.modalContainer}>

            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Nueva tarea</Text>
                <Text style={styles.subtitle}>
                  Organiza tus pendientes
                </Text>
              </View>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <ScrollView
              style={styles.form}
              contentContainerStyle={styles.formContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.inputGroup}>
                <Text style={styles.label}>TÍTULO</Text>

                <TextInput
                  placeholder="Ej. Terminar proyecto..."
                  placeholderTextColor="#A0A7B4"
                  value={task.title}
                  onChangeText={(value) =>
                    setTask({ ...task, title: value })
                  }
                  style={styles.input}
                  maxLength={80}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>DESCRIPCIÓN</Text>

                <TextInput
                  placeholder="Agrega algunos detalles..."
                  placeholderTextColor="#A0A7B4"
                  value={task.content}
                  onChangeText={(value) =>
                    setTask({ ...task, content: value })
                  }
                  style={[styles.input, styles.textArea]}
                  multiline
                  textAlignVertical="top"
                  maxLength={500}
                />
              </View>
            </ScrollView>

            <View style={styles.footer}>
              <TouchableOpacity
                style={[
                  styles.saveButton,
                  !task.title.trim() && styles.disabledButton
                ]}
                onPress={handleSave}
                disabled={!task.title.trim()}
              >
                <Text style={styles.saveButtonText}>
                  Guardar tarea
                </Text>
              </TouchableOpacity>
            </View>

          </SafeAreaView>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end'
  },
  keyboardContainer: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 22,
    paddingTop: 20
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#172033'
  },
  subtitle: {
    fontSize: 13,
    color: '#98A2B3',
    marginTop: 5
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center'
  },
  closeText: {
    fontSize: 17,
    color: '#667085'
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F1F4',
    marginBottom: 26
  },
  form: {
    flex: 1
  },
  formContent: {
    gap: 24,
    paddingBottom: 20
  },
  inputGroup: {
    gap: 9
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#667085',
    letterSpacing: 0.8
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FAFBFC',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 14,
    color: '#172033'
  },
  textArea: {
    height: 140,
    paddingTop: 14
  },
  footer: {
    paddingTop: 14,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F1F4'
  },
  saveButton: {
    backgroundColor: '#5844EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  disabledButton: {
    opacity: 0.45
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600'
  }
})
