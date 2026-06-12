import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';


import Logo from '../../assets/estacao.jpg';



export default function Registro({ navigation }) {


  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confSenha, setConfSenha] = useState('');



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




        <View style={styles.logoBox}>


          <Image

            source={Logo}

            style={styles.logo}

          />


        </View>





        <Text style={styles.title}>
          Criar conta
        </Text>




        <Text style={styles.subtitle}>
          Cadastre-se na estação meteorológica
        </Text>







        <View style={styles.card}>






          <Text style={styles.label}>
            E-MAIL
          </Text>



          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="seu@email.com"

              placeholderTextColor="#B05A87"

              value={email}

              onChangeText={setEmail}

              keyboardType="email-address"

              autoCapitalize="none"

            />

          </View>







          <Text style={styles.label}>
            SENHA
          </Text>



          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="••••••••"

              placeholderTextColor="#B05A87"

              value={senha}

              onChangeText={setSenha}

              secureTextEntry

            />


          </View>







          <Text style={styles.label}>
            CONFIRMA SENHA
          </Text>





          <View style={styles.inputBox}>


            <TextInput

              style={styles.input}

              placeholder="••••••••"

              placeholderTextColor="#B05A87"

              value={confSenha}

              onChangeText={setConfSenha}

              secureTextEntry

            />


          </View>









          <TouchableOpacity

            style={styles.registerButton}

            onPress={() =>
              navigation.replace('Login')
            }

          >



            <Text style={styles.buttonText}>
              Cadastrar
            </Text>


          </TouchableOpacity>








          <TouchableOpacity

            style={styles.backButton}

            onPress={() =>
              navigation.replace('Login')
            }

          >



            <Text style={styles.backText}>
              Voltar
            </Text>


          </TouchableOpacity>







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





logoBox:{

width:150,

height:150,

borderRadius:75,

backgroundColor:'#FFE4F0',

padding:8,

overflow:'hidden',

marginBottom:18,


shadowColor:'#000',

shadowOpacity:0.15,

shadowRadius:10,

elevation:6,

},





logo:{

width:'100%',

height:'100%',

borderRadius:75,

},






title:{

color:'#5A2A40',

fontSize:28,

fontWeight:'800',

},






subtitle:{

color:'#B05A87',

fontSize:14,

marginTop:6,

marginBottom:25,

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

justifyContent:'center',

paddingHorizontal:15,

marginBottom:16,

},





input:{

color:'#5A2A40',

fontSize:15,

},






registerButton:{

height:54,

backgroundColor:'#FF8FC7',

borderRadius:14,

alignItems:'center',

justifyContent:'center',

},






buttonText:{

color:'#FFF',

fontSize:16,

fontWeight:'800',

},






backButton:{

height:52,

borderRadius:14,

borderWidth:1,

borderColor:'#FFB7D9',

alignItems:'center',

justifyContent:'center',

marginTop:12,

},






backText:{

color:'#FF5FA2',

fontSize:15,

fontWeight:'700',

},


});