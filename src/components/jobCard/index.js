import {View, Text} from 'react-native';
import get from 'lodash/get';
import map from 'lodash/map';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import {StatusTag} from '../../common/statustags';
import {getJobCardFooter} from '../../utilities/jobs';

const JobCard = ({job, actions, role,index}) => {
  const footer = getJobCardFooter(role, job);
  return (
    <View
      className={`border border-selectedprimary rounded-lg mt-2.5 mb-2.5 flex flex-col`}>
      <View className=" h-8 items-center flex flex-row my-1 ">
        <View className="flex flex-row items-center basis-2/3  px-5 ">
          <OvalIcon />
          <Text className="text-xs text-label font-semibold">
            {' '}
            {get(job, 'pickup_date_formatted')} [{index}]
          </Text>
        </View>
        <View className="basis-1/3 items-end px-2 ">
          <StatusTag type={get(job, 'status.name')} />
        </View>
      </View>

      <View className="h-28   flex flex-row px-5">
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
          <Text className="text-base font-semibold text-label" adjustsFontSizeToFit={true} numberOfLines={1}>
            ${get(job, 'price')}
          </Text>
          <Text className="text-xs font-normal text-primary">Job price</Text>
        </View>
      </View>

      <View className="h-14   flex flex-row justify-between px-5  items-center">
        {actions}
      </View>
      {footer && footer}
    </View>
  );
};

export default JobCard;
