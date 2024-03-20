import React, {useState, memo, useCallback} from 'react';
import {View, Text, Image, Dimensions, SafeAreaView} from 'react-native';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import styles from './styles';
import slider1 from '../../assets/images/slider1.png';
import slider2 from '../../assets/images/slider2.png';
import get from 'lodash/get';
import ButtonPrimary from '../../common/buttonPrimary';

const windowWidth = Dimensions.get('window').width;

const Slider = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = [
    {id: 1, image: slider1},
  {id: 2, image: slider2},
    {id: 3, image: slider1},
  ];
  const renderItem = ({item}) => (
    <View className=" flex justify-center items-center mt-8">
      <Image source={get(item, 'image')} resizeMode="cover" />
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );
  return (
    <View>
      <Carousel
        className="flex"
        enableSnap={true}
        data={items}
        renderItem={renderItem}
        sliderWidth={windowWidth}
        itemWidth={windowWidth}
        onSnapToItem={index => setActiveIndex(index)}
        loop={true}
        autoplay={true}
        autoplayInterval={2000}
      />
      <Pagination
        dotsLength={items.length}
        activeDotIndex={activeIndex}
        activeDotScale={1.5}
        dotStyle={styles.dotStyle}
        inactiveDotScale={1}
        inactiveDotStyle={styles.inactiveDotStyle}
      />
    </View>
  );
});

const WelcomeScreen = () => {
  return (
    <View className="flex flex-col h-full">
      <View style="basis-1/2 bg-blue-500">
        <Slider />
      </View>
      <View className="basis-1/4 justify-center items-center">
        <Text className="text-6xl text-center text-darkprimary">
          Recyle & Reuse goes hand in hand
          
        </Text>
      </View>

      <View
        key="buttonView"
        className="basis-1/4 justify-end bottom-15 absolute inset-x-0 bottom-0">
        <View key="button" className="space-y-4 p-3 ">
          <View>
            <ButtonPrimary title="Create new account" type="primary" />
          </View>
          <View>
            <ButtonPrimary title="Login" type="secondary" />
          </View>
        </View>
      </View>
    </View>
  );
};

export default WelcomeScreen;
