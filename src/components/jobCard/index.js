import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import get from 'lodash/get';
import map from 'lodash/map';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import StatusTag from '../../common/statustags';

export const Action = ({title, extraClass, onClick}) => {
  return (
    <TouchableOpacity
      onPress={onClick}
      className={`basis-1/2  border border-primary rounded-3xl h-8 justify-center items-center ${extraClass}`}>
      <Text className="text-primary">{title}</Text>
    </TouchableOpacity>
  );
};

const JobCard = ({job,actions}) => {
  return (
    <View className="border border-selectedprimary rounded-lg mt-2.5 mb-2.5 h-60 flex flex-col">
      <View className="basis-2/12 items-center flex flex-row">
        <View className="flex flex-row items-center basis-2/3  px-5 ">
          <OvalIcon />
          <Text className="text-xs text-label font-semibold">
            {' '}
            {get(job, 'pickup_date_formatted')}
          </Text>
        </View>
        <View className="basis-1/3 items-end px-2 ">
          <StatusTag type={get(job, 'status.name')} />
        </View>
      </View>

      <View className="basis-6/12   flex flex-row px-5">
        <View className="basis-1/2 justify-between py-1 ">
          {get(job, 'items', []).length <= 2 ? (
            map(get(job, 'items'), item => (
              <View className=" basis-1/2 h-full justify-center">
                <Text className="text-sm font-normal text-tertiaryLight">
                  {get(item, 'type.name')}
                </Text>
                <Text className="text-xs text-tertiaryLight">
                  {get(item, 'qty')} Qty
                </Text>
              </View>
            ))
          ) : (
            <>
              <View className=" basis-1/2 h-full justify-center">
                <Text className="text-sm font-normal text-tertiaryLight">
                  {get(job, 'items.0.type.name')}
                </Text>
                <Text className="text-xs text-tertiaryLight">
                  {get(job, 'items.0.qty')} Qty
                </Text>
              </View>
              <View className=" basis-1/2 h-full justify-center">
                <Text className="text-sm font-normal text-tertiaryLight">
                  +{get(job, 'items', []).length - 1} more itmes
                </Text>
              </View>
            </>
          )}
        </View>

        <View className="basis-1/2 bg-selectedprimary justify-center items-center rounded-lg m-3 ">
          <Text className="text-base font-semibold text-label">
            {get(job, 'price')}$
          </Text>
          <Text className="text-xs font-normal text-primary">Job price</Text>
        </View>
      </View>

      <View className="basis-3/12  flex flex-row flex-1 justify-between px-5  items-center">
        {actions}
      </View>
      <View className="basis-2/12 justify-end">
        <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
          <Text className="text-label text-xs font-normal">
            Pickup by : Desiree Renner{' '}
          </Text>
          <Icon name="phone" size={25} />
        </View>
      </View>
    </View>
  );
};

export default JobCard;
