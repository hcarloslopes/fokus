import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const pomodoro = [
  {
    id: 'focus',
    initialvalue: 25,
    image: require('./pomodoro.png')
},  
{
    id: 'short',
    initialvalue: 5,
    image: require('./short.png')
},
{
    id: 'long',
    initialvalue: 15,
    image: require('./long.png')
},
]

export default function Index() {

  const [timerType, setTimerType] = useState(pomodoro[0])

  return (
    <View
      style={styles.container}
    >
     <Image source={timerType.image}/>
      <View style={styles.actions}>
        <View style={styles.context}>
            <Pressable style={styles.contextButtonActive}>
              <Text style={styles.contextButtonText}>
                Foco
              </Text>
            </Pressable>
            <Pressable>
              <Text style={styles.contextButtonText}>
                Pausa Curta
              </Text>
            </Pressable>
            <Pressable>
              <Text style={styles.contextButtonText}>
                Pausa Longa
              </Text>
            </Pressable>            
        </View>
        <Text style={styles.timer}>
          {new Date(timerType.initialvalue * 1000).toLocaleDateString('pt-BR', { minute: '2-digit', second: '2-digit' })}
        </Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>  
          Começar
          </Text>
        </Pressable>
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Projeto fictício e sem fins comerciais.. 
          </Text>

          <Text style={styles.footerText}>
            Desenvolvido por Alura. 
          </Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#021123',
        gap: 40,
      },
    actions: {
      paddingVertical: 24,
      paddingHorizontal: 24,
      backgroundColor: '#14448080',
      width: '80%',
      borderRadius: 32,
      borderWidth: 2,
      borderColor:'#144480',
      gap: 32,
    },
    context: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    contextButtonText:{
      fontSize: 12.5,
      color: '#FFF', 
      padding: 8,
    },
    contextButtonActive:{
      backgroundColor: '#144480', 
      borderRadius: 8,
    },
    timer:{
      fontSize: 54,
      color: '#FFF',
      fontWeight: 'bold',
      textAlign: 'center',

    },
    button:{
      backgroundColor: '#B872FF',
      borderRadius: 32,
      padding: 8,

    },
    buttonText:{
      textAlign: 'center',
      color: '#021123',
      fontSize: 18,
      fontWeight: 'semibold',
    },
    footer: {
      width: '80%',

    },
    footerText:{
      color: '#98A0A8',
      textAlign: 'center',
      fontSize: 12.5,
    }

})

