import {View} from 'react-native';
import ButtonPrimary from '../../common/buttonPrimary';
import get from 'lodash/get';

const RegistrationFooter = ({registration, onNext, isDisabled}) => {
  return get(registration, 'screen') !== 4 ? (
    <View>
      <View className="border-b-4 border-gray-300" />
      <View className="m-4">
        <ButtonPrimary
          title="Next"
          type={isDisabled ? 'disabled' : 'primary'}
          disabled={isDisabled}
          onClick={() => {
            onNext(get(registration, 'screen') + 1);
          }}
        />
      </View>
    </View>
  ) : (
    <View>
      <View className="border-b-2 border-gray-300" />
      <View className="flex-row">
        <View className=" flex-1 m-4">
          <ButtonPrimary
            type={isDisabled ? 'disabled' : 'primary'}
            disabled={isDisabled}
            title="Submit"
            onClick={() => {
              onNext(get(registration, 'screen'));
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default RegistrationFooter;
