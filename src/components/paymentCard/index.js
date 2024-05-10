import {List, Checkbox} from 'react-native-paper';
import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/AntDesign';

import {COLOR_PRIMARY} from '../../styles/style-constants';
import {getCardIcon} from '../../utilities/helpers';

const PaymentCard = ({
  cardDetails,
  name,
  checked,
  onChecked,
  onDelete,
  showDelete,
}) => {
  return (
    <List.Item
      title={name}
      description={() => (
        <View className="mt-2">
          <Text className="text-slate-500">
            ************{get(cardDetails, 'last4')}{' '}
            {`${
              get(cardDetails, 'three_d_secure_usage.supported')
                ? '| Secured'
                : ''
            }`}
          </Text>
        </View>
      )}
      className="bg-white border-b-slate-200 border-b px-2 "
      left={() => (
        <View className=" mt-4 justify-center h-8 border border-stone-300 ">
          {getCardIcon(get(cardDetails, 'brand'))}
        </View>
      )}
      right={() => (
        <View className="justify-between h-20 p-0 items-center">
          <Checkbox.Android
            status={checked ? 'checked' : 'unchecked'}
            style={{borderRadius: 50}}
            onPress={() => {
              if (!checked) {
                console.log('mark default');
                onChecked();
              }
            }}
          />
          {showDelete && (
            <TouchableOpacity
              onPress={() => {
                onDelete();
              }}>
              <Icon name="delete" size={20} color={COLOR_PRIMARY} />
            </TouchableOpacity>
          )}
        </View>
      )}></List.Item>
  );
};

export default PaymentCard;
