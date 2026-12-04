import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native"

interface TaskHeaderProps {
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>
}

export default function TaskHeader({
  setOpenModal
}: TaskHeaderProps) {

  return (
    <View style={styles.cardContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Tareas</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setOpenModal(true)}
        >
          <Text style={styles.buttonText}>
            + Agregar tarea
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  cardContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#172033'
  },
  button: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#e5e3f0'
  },
  buttonText: {
    color: '#131111',
    fontSize: 13,
    fontWeight: '600'
  }
})