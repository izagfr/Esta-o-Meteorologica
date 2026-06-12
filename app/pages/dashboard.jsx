import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet
} from 'react-native';

import {
  LineChart,
  PieChart
} from 'react-native-chart-kit';



const { width } = Dimensions.get('window');



const dadosLinha = {

  labels: [
    'Jan',
    'Fev',
    'Mar',
    'Abr',
    'Mai',
    'Jun'
  ],

  datasets: [
    {
      data:[
        65,
        66,
        68,
        77,
        50,
        40
      ]
    }
  ]

};




const dadosPizza = [

  {
    name:'Jd Paulista',
    temp:18,
    color:'#FF8FC7'
  },


  {
    name:'Portal dos Nobre',
    temp:20,
    color:'#FFB7D9'
  },


  {
    name:'Três Pontes',
    temp:15,
    color:'#C77DFF'
  },


  {
    name:'Jd Alto da Boa Vista',
    temp:15,
    color:'#FFD6E8'
  }

];





const chartConfig = {


  backgroundGradientFrom:'#FFE4F0',

  backgroundGradientTo:'#FFF5FA',


  decimalPlaces:0,


  color:(opacity = 1)=>
    `rgba(255,95,162,${opacity})`,


  labelColor:() =>
    '#B05A87',



  propsForDots:{

    r:'5',

    strokeWidth:'2',

    stroke:'#FF5FA2'

  }


};








export default function Dashboard(){



return(


<ScrollView

style={styles.container}

showsVerticalScrollIndicator={false}

>



<Text style={styles.title}>
  Estação Meteorológica Sesi
</Text>



<Text style={styles.subtitle}>
  Monitoramento climático
</Text>





<View style={styles.card}>


<Text style={styles.cardTitle}>
  Últimas medições
</Text>




<View style={styles.row}>

<Text style={styles.item}>
🌡️ 12/06/2026
</Text>

<Text style={styles.value}>
25°C
</Text>

</View>





<View style={styles.row}>

<Text style={styles.item}>
🌡️ 11/06/2026
</Text>

<Text style={styles.value}>
22°C
</Text>

</View>





<View style={styles.row}>

<Text style={styles.item}>
💧 12/06/2026
</Text>

<Text style={styles.value}>
60%
</Text>

</View>





<View style={styles.row}>

<Text style={styles.item}>
💧 11/06/2026
</Text>

<Text style={styles.value}>
80%
</Text>

</View>



</View>







<View style={styles.card}>


<Text style={styles.cardTitle}>
Acompanhe em tempo real
</Text>




<LineChart

data={dadosLinha}

width={width - 64}

height={220}

chartConfig={chartConfig}

bezier

style={styles.chart}

/>






<Text style={styles.cardTitle}>
Bairros de Mirandópolis
</Text>






<PieChart

data={dadosPizza}

width={width - 64}

height={220}

chartConfig={chartConfig}

accessor="temp"

backgroundColor="transparent"

paddingLeft="10"

absolute

/>



</View>





</ScrollView>


);


}







const styles = StyleSheet.create({



container:{

flex:1,

backgroundColor:'#FFF5FA',

paddingHorizontal:20,

},




title:{

color:'#5A2A40',

fontSize:25,

fontWeight:'800',

marginTop:35,

},




subtitle:{

color:'#B05A87',

fontSize:15,

marginTop:6,

marginBottom:25,

},





card:{

backgroundColor:'#FFE4F0',

borderRadius:24,

padding:20,

marginBottom:20,


shadowColor:'#000',

shadowOpacity:0.15,

shadowRadius:10,

elevation:6,

},




cardTitle:{

color:'#5A2A40',

fontSize:18,

fontWeight:'800',

marginBottom:18,

},





row:{

flexDirection:'row',

justifyContent:'space-between',

backgroundColor:'#FFF0F7',

padding:14,

borderRadius:14,

marginBottom:10,

},




item:{

color:'#5A2A40',

fontSize:14,

},




value:{

color:'#FF5FA2',

fontWeight:'800',

},




chart:{

borderRadius:20,

marginBottom:20,

},


});