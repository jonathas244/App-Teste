import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Corrigido: adicionamos 'key' e 'handleDelete' no tipo
type TarefaProps = {
  data: {
    key: string;
    item: string;
  };
  handleDelete: (key: string) => void;
};

export default function Tarefa({ data, handleDelete }: TarefaProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleDelete(data.key)}
      >
        <FontAwesome name="trash" size={20} color="#22272e" />
      </TouchableOpacity>

      <Text>{data.item}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
      container: {
        backgroundColor: 'rgba(196,196,196,0.9)',
        marginTop: 12,
        padding: 12,
        borderRadius: 4,
        flexDirection: 'row',
        alignItems: 'center',

  },

      button: {
        marginRight: 8,
        
  },


});

