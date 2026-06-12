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



export default function Login({ navigation }) {


  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');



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
          Bem-vindo
        </Text>



        <Text style={styles.subtitle}>
          Entre na sua estação meteorológica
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







          <TouchableOpacity

            style={styles.loginButton}

            onPress={() =>
              navigation.replace('Principal')
            }

          >


            <Text style={styles.loginText}>
              Entrar
            </Text>


          </TouchableOpacity>








          <View style={styles.divider}>


            <View style={styles.line}/>


            <Text style={styles.or}>
              ou
            </Text>


            <View style={styles.line}/>


          </View>







          <TouchableOpacity

            style={styles.registerButton}

            onPress={() =>
              navigation.navigate('Registro')
            }

          >



            <Text style={styles.registerText}>
              Criar uma conta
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

width:170,

height:170,

borderRadius:85,

backgroundColor:'#FFE4F0',

padding:8,

overflow:'hidden',

marginBottom:20,


shadowColor:'#000',

shadowOpacity:0.15,

shadowRadius:12,

elevation:6,

},





logo:{

width:'100%',

height:'100%',

borderRadius:85,

},





title:{

color:'#5A2A40',

fontSize:28,

fontWeight:'800',

},






subtitle:{

color:'#B05A87',

marginTop:6,

marginBottom:28,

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

height:54,

backgroundColor:'#FFF0F7',

borderRadius:14,

borderWidth:1,

borderColor:'#FFB7D9',

justifyContent:'center',

paddingHorizontal:15,

marginBottom:18,

},





input:{

color:'#5A2A40',

fontSize:15,

},





loginButton:{

height:54,

backgroundColor:'#FF8FC7',

borderRadius:14,

alignItems:'center',

justifyContent:'center',

},





loginText:{

color:'#FFF',

fontSize:17,

fontWeight:'800',

},





divider:{

flexDirection:'row',

alignItems:'center',

marginVertical:20,

},





line:{

flex:1,

height:1,

backgroundColor:'#FFB7D9',

},





or:{

color:'#B05A87',

marginHorizontal:12,

},






registerButton:{

height:52,

borderRadius:14,

borderWidth:1,

borderColor:'#FF8FC7',

alignItems:'center',

justifyContent:'center',

},





registerText:{

color:'#FF5FA2',

fontWeight:'700',

},



});