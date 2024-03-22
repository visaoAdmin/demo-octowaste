
import {View  } from'react-native';
import ButtonPrimary from '../../common/buttonPrimary';
import get from 'lodash/get';
import assign from 'lodash/assign';

const RegistrationFooter = ({setRegistration, registration}) => {
    return get(registration, 'screen') !== 4 ? (
      <View>
        <View className="border-b-4 border-gray-300" />
        <View className="m-4">
          <ButtonPrimary
            title="Next"
            type="primary"
            onClick={() => {
              assign(registration, {
                screen: get(registration, 'screen') + 1,
              });
              setRegistration({...registration});
            }}
          />
        </View>
      </View>
    ) : (
      <View>
        <View className="border-b-2 border-gray-300" />
        <View className="flex-row">
          <View className="flex-1 m-4 h-full ">
            <ButtonPrimary title="Skip" type="secondary" onClick={() => {}} />
          </View>
          <View className=" flex-1 m-4">
            <ButtonPrimary title="Submit" type="primary" onClick={() => {}} />
          </View>
        </View>
      </View>
    );
  };

  export default RegistrationFooter