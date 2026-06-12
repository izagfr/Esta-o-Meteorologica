import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';



export default function Cadastro() {


  const [temp, setTemp] = useState('');
  const [hum, setHum] = useState('');
  const [kmVento, setKmVento] = useState('');



  const handleSalvar = () => {

    if (!temp || !hum || !kmVento) {

      return;

    }

  };



  return (


    <SafeAreaView style={styles.container}>


      <KeyboardAvoidingView

        style={styles.wrapper}

        behavior={
          Platform.OS === 'ios'
          ? 'padding'
          : 'height'
        }

      >



        <View style={styles.iconWrapper}>

          <Text style={styles.icon}>
            ☁️
          </Text>

        </View>




        <Text style={styles.title}>
          Cadastro de medição
        </Text>



        <Text style={styles.subtitle}>
          Registre os dados climáticos
        </Text>





        <View style={styles.card}>



          <Text style={styles.label}>
            TEMPERATURA
          </Text>


          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="0.0"

              placeholderTextColor="#B05A87"

              value={temp}

              onChangeText={setTemp}

              keyboardType="numeric"

            />


            <Text style={styles.unit}>
              °C
            </Text>


          </View>






          <Text style={styles.label}>
            HUMIDADE
          </Text>


          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="0"

              placeholderTextColor="#B05A87"

              value={hum}

              onChangeText={setHum}

              keyboardType="numeric"

            />


            <Text style={styles.unit}>
              %
            </Text>


          </View>






          <Text style={styles.label}>
            VELOCIDADE DO VENTO
          </Text>




          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="0"

              placeholderTextColor="#B05A87"

              value={kmVento}

              onChangeText={setKmVento}

              keyboardType="numeric"

            />


            <Text style={styles.unit}>
              km/h
            </Text>


          </View>






          <View style={styles.divider}/>





          <TouchableOpacity

            style={styles.button}

            onPress={handleSalvar}

          >


            <Text style={styles.buttonText}>
              Salvar medição
            </Text>


          </TouchableOpacity>





          <Text style={styles.footer}>
            Todos os campos são obrigatórios
          </Text>




        </View>



      </KeyboardAvoidingView>


    </SafeAreaView>


  );

}






const styles = StyleSheet.create({



container:{

  flex:1,

  backgroundColor:'#FFF5FA',

},




wrapper:{

  flex:1,

  justifyContent:'center',

  alignItems:'center',

  paddingHorizontal:24,

},




iconWrapper:{

  width:90,

  height:90,

  borderRadius:45,

  backgroundColor:'#FFE4F0',

  justifyContent:'center',

  alignItems:'center',

  marginBottom:18,


},




icon:{

  fontSize:42,

},




title:{

  color:'#5A2A40',

  fontSize:25,

  fontWeight:'800',

},




subtitle:{

  color:'#B05A87',

  marginTop:6,

  marginBottom:25,

  fontSize:14,

},




card:{

  width:'100%',

  backgroundColor:'#FFE4F0',

  borderRadius:24,

  padding:22,


  shadowColor:'#000',

  shadowOpacity:0.15,

  shadowRadius:10,

  elevation:6,

},




label:{

  color:'#B05A87',

  fontSize:12,

  fontWeight:'700',

  marginBottom:8,

  letterSpacing:1,

},




inputBox:{

  height:52,

  backgroundColor:'#FFF0F7',

  borderRadius:14,

  borderWidth:1,

  borderColor:'#FFB7D9',

  flexDirection:'row',

  alignItems:'center',

  paddingHorizontal:15,

  marginBottom:16,

},




input:{

  flex:1,

  color:'#5A2A40',

  fontSize:15,

},




unit:{

  color:'#FF5FA2',

  fontWeight:'700',

},




divider:{

  height:1,

  backgroundColor:'#FFB7D9',

  marginVertical:18,

},




button:{

  height:54,

  backgroundColor:'#FF8FC7',

  borderRadius:14,

  justifyContent:'center',

  alignItems:'center',

},




buttonText:{

  color:'#FFF',

  fontSize:16,

  fontWeight:'800',

},




footer:{

  color:'#B05A87',

  textAlign:'center',

  marginTop:14,

  fontSize:12,

},


});