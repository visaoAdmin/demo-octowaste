import React, {useState} from 'react';
import {View, Text, Image, Dimensions} from 'react-native';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import styles from './styles';

import slider1 from '../../assets/images/slider1.png';
import slider2 from '../../assets/images/slider2.png';
import get from 'lodash/get';
import ButtonPrimary from '../../common/buttonPrimary';

const windowWidth = Dimensions.get('window').width;

const WelcomeScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = [
    {id: 1, image: slider1},
    {id: 2, image: slider2},
    {id: 3, image: slider1},
  ];

  const renderItem = ({item}) => (
    <View className=" flex  justify-center items-center mt-8">
      <Image source={get(item, 'image')} resizeMode="cover" />
      <Text style={styles.title}>{item.title}</Text>
    </View>
  );

  return (
    <View className="flex h-full bg-orange-100">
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
          dotStyle={{
            width: 26,
            backgroundColor: '#0C4D2A',
            height: 9,
            borderRadius: 50,
          }}
          inactiveDotScale={1}
          inactiveDotStyle={{
            backgroundColor: '#C8C8C8',
            width: 10,
            height: 9,
            width: 10,
          }}
        />
      </View>
      <View className="flex justify-center items-center">
        <Text className="text-6xl p-5 text-center text-darkprimary">
          Recyle & Reuse goes hand in hand
        </Text>
      </View>

      <View
        key="bottom"
        className=" flex flex-col space-y-4 absolute bottom-0 right-0 left-0 p-7 ">
        <View>
          <ButtonPrimary title="Create new account" type="primary" />
        </View>
        <View>
          <ButtonPrimary title="Login" type="secondary" />
        </View>
      </View>
    </View>
  );
};

export default WelcomeScreen;
