import {View, Text} from 'react-native';
import get from 'lodash/get';
import map from 'lodash/map';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import {StatusTag} from '../../common/statustags';
import {getJobCardFooter} from '../../utilities/jobs';

const JobCard = ({job, actions, role, index}) => {
  const footer = getJobCardFooter(role, job);
  let textColor = 'text-primary';
  let bgColor = 'bg-selectedprimary';
  let paymentText = 'Job price';
  if (
    get(job, 'action.can_show_payment_status') &&
    get(job, 'is_payment_done')
  ) {
    textColor = 'text-[#1677ff]';
    bgColor = 'bg-[#bae0ff]';
    paymentText = 'Payment Recieved';
  }
  if (
    get(job, 'action.can_show_payment_status') &&
    !get(job, 'is_payment_done')
  ) {
    textColor = 'text-[#cf1322]';
    bgColor = 'bg-[#fcc6c3]';
    paymentText = 'Payment Failed';
  }

  const getStatusName = val => {
    switch (val) {
      case 0:
        return 'Pending';
      case 3:
        return get(job,'is_settled') ? "Settled" : 'Completed';
      case 1:
        return 'Accepted';
      case 2:
        return 'In Progress';
    }
  };

  return (
    <View
      className={`border border-selectedprimary rounded-lg mt-2.5 mb-2.5 flex flex-col`}>
      <View className=" h-8 items-center flex flex-row my-1 justify-between ">
        <View className="flex flex-row items-center px-5 ">
          <OvalIcon />
          <Text className="text-xs text-label font-semibold">
            {' '}
            {get(job, 'pickup_date_formatted')}
          </Text>
        </View>
        <View className=" items-end px-2 flex flex-row ">
          <StatusTag
            value={get(job, 'status.value')}
            name={getStatusName( get(job, 'status.value'))}
          />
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

        <View
          className={`basis-1/2 ${bgColor} justify-center items-center rounded-lg m-3 relative `}
          style={{opacity: 0.8}}>
          <Text
            className={`text-base font-semibold text-label ${textColor}`}
            adjustsFontSizeToFit={true}
            numberOfLines={1}>
            ${get(job, 'price')}
          </Text>
          <Text className={`text-xs font-normal ${textColor} `}>
            {paymentText}
          </Text>

          <View className="flex  top-1 "></View>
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
