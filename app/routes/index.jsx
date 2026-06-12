import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';


// TELAS

import Login from '../pages/login';
import Registro from '../pages/registro';
import Cadastro from '../pages/cadastro';
import Dashboard from '../pages/dashboard';



// NAVEGADORES

const Stack = createStackNavigator();
const Draw = createDrawerNavigator();





function MenuSuperior() {


  return (

    <Draw.Navigator


      screenOptions={({route}) => ({



        headerShown:true,



        headerStyle:{

          backgroundColor:'#FFE4F0',

        },



        headerTintColor:'#5A2A40',



        headerTitleStyle:{

          fontWeight:'800',

        },




        drawerStyle:{

          backgroundColor:'#FFF5FA',

          width:260,

        },




        drawerActiveTintColor:'#FF5FA2',


        drawerInactiveTintColor:'#B05A87',






        drawerIcon:({color,size,focused})=>{


          let nomeIcone = 'home-outline';




          if(route.name === 'Home'){


            nomeIcone = focused

            ? 'home'

            : 'home-outline';


          }







          if(route.name === 'Cadastro'){


            nomeIcone = focused

            ? 'add-circle'

            : 'add-circle-outline';


          }







          if(route.name === 'Registro'){


            nomeIcone = focused

            ? 'person'

            : 'person-outline';


          }







          return (



            <Ionicons

              name={nomeIcone}

              size={size}

              color={color}

            />



          );


        }



      })}




    >







      <Draw.Screen


        name="Home"

        component={Dashboard}

        options={{

          title:'Dashboard',

          headerTitleAlign:'center'

        }}


      />









      <Draw.Screen


        name="Cadastro"

        component={Cadastro}

        options={{

          title:'Nova medição'

        }}



      />










      <Draw.Screen


        name="Registro"

        component={Registro}

        options={{

          title:'Criar conta'

        }}



      />







    </Draw.Navigator>


  );

}









export default function Rotas(){



  return (



    <Stack.Navigator



      screenOptions={{


        headerShown:false


      }}




    >







      <Stack.Screen


        name="Login"

        component={Login}


      />






      <Stack.Screen


        name="Registro"

        component={Registro}


      />







      <Stack.Screen


        name="Cadastro"

        component={Cadastro}


      />









      <Stack.Screen


        name="Principal"

        component={MenuSuperior}


      />






    </Stack.Navigator>


  );


}