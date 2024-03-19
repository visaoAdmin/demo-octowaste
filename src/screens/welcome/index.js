
import { View, Text, Image } from "react-native"
import styles from './styles';
import slider1 from '../../assets/images/slider1.png'
import slider2 from '../../assets/images/slider2.png'
import Carousel from 'react-native-reanimated-carousel';
import get from 'lodash/get'

const WelcomeScreen=()=>{
    const items = [
        { id: 1, title: 'Slide 1', image : slider1 },
        { id: 2, title: 'Slide 2', image : slider2},
        { id: 3, title: 'Slide 3', image : slider1 },
      ];
    return(
    //     <Carousel
    //     items={items}
    //     renderItem={({ item }) => (
    //         <Image
    //           style={styles.tinyLogo}
    //           resizeMode="cover"
    //           source={
    //            get(item,'image')
    //           }
    //         />
    //     //   <View style={[styles.slide, { backgroundColor: getRandomColor() }]}>
    //     //     <Text style={styles.slideText}>{item.title}</Text>
    //     //   </View>
    //     )}
    //     // sliderWidth={width}
    //     // itemWidth={width}
    //   />
        <View className ='mt-8 p-2 bg-white'>
            <View className="justify-center bg-red" >
            <Image
              style={styles.tinyLogo}
              resizeMode="cover"
              source={
               slider1
              }
            />
            </View>
            <Text>this is welcome screen</Text>
        </View>
    )
}
export default WelcomeScreen