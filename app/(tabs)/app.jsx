import Tarefa from "@/components/Tarefa";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [list, setList] = useState([]);

  function handleAdd() {
    if (tarefa === '') return;

    const novaTarefa = {
      key: String(Date.now()),
      item: tarefa
    };

    setList([...list, novaTarefa]);
    setTarefa('');
  }

  function handleDelete(key) {
    const filtroItem = list.filter((tarefa) => tarefa.key !== key);
    setList(filtroItem);
  }

  

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tarefa</Text>

      <View style={styles.containerInput}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa.."
          value={tarefa}
          onChangeText={(text) => setTarefa(text)}
        />
       <TouchableOpacity style={styles.buttonAdd}
                          name= "plus"
                          size={40}
                          color={'#fff'}
                          onPress={handleAdd}
                          >
        <Text style={{ color: '#fff', fontSize: 24 }}>+</Text>
          </TouchableOpacity>
      </View>
      <FlatList
        style={styles.list}
        data={list}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Tarefa data={item} handleDelete={handleDelete} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    paddingTop: 28,
    paddingHorizontal: 20
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#fff',
    marginTop: '5%',
    marginBottom: 12
  },
  containerInput: {
    flexDirection: 'row',
    width: '100%',
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22
  },
  input: {
    backgroundColor: '#fbfbfb',
    width: '65%',
    height: 44,
    borderRadius: 4,
    paddingHorizontal: 14
  },
  buttonAdd: {
    backgroundColor: "#73f7ff",
    paddingHorizontal: 16,
    height: 44,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: "center",
    marginLeft: 8,
  },
  itemLista: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 8
  },
  list: {
    flex: 1,
    backgroundColor: '#fff',
    paddingStart: '4%',
    paddingEnd: '4%',
  }
});
