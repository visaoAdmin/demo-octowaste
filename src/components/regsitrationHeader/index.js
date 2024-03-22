import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import assign from 'lodash/assign';
import BackArrow from '../../../assets/common/backArrow.svg';
import {AnimatedCircularProgress} from 'react-native-circular-progress';
import { COLOR_PRIMARY, COLOR_LIGHT_GREY_1 } from '../../styles/style-constants';
import { WELCOME_SCREEN } from '../../constants/routes';

const RegistrationHeader = ({registration, setRegistration, navigation}) => {
    return (
      <View
        className="basis-1/6 mx-4 flex flex-row space-between  items-center"
        key="header">
        <TouchableOpacity
          className="basis-3/4"
          onPress={() => {
            if(get(registration, 'screen')===1){
              navigation.navigate(WELCOME_SCREEN)
            }
            if(get(registration, 'screen')>1){
              assign(registration, {
                screen: get(registration, 'screen') - 1,
              });
              setRegistration({...registration});
            }
            
          }}>
          <BackArrow />
        </TouchableOpacity>
  
        <View className="basis-1/4 items-end">
          <AnimatedCircularProgress
            style={{display: 'block'}}
            size={70}
            width={7}
            fill={get(registration, 'screen') * 25}
            tintColor={COLOR_PRIMARY}
            onAnimationComplete={() => console.log('onAnimationComplete')}
            backgroundColor={COLOR_LIGHT_GREY_1}>
            {() => (
              <Text className="text-primary text-xl">
                {get(registration, 'screen')}/4
              </Text>
            )}
          </AnimatedCircularProgress>
        </View>
      </View>
    );
  };

export default RegistrationHeader