import {View, Text, Linking, TouchableOpacity} from 'react-native';
import LocationIcon from '../../../assets/common/navigation.svg';
import NoJobIcon from '../../../assets/common/noJob.svg';
import PhoneIcon from '../../../assets/common/phone.svg';
import get from 'lodash/get';
import moment from 'moment';
import {ExpandableCalendar, CalendarProvider} from 'react-native-calendars';
import {
  COLOR_PRIMARY,
  COLOR_TERTIARY_LIGHT,
} from '../../styles/style-constants';
import {useEffect, useState} from 'react';
import ButtonPrimary from '../../common/buttonPrimary';

export const EmptyLocation = () => {
  return (
    <View className="justify-center items-center h-96	space-y-4		">
      <LocationIcon />
      <Text className="text-lg text-label">please select location</Text>
    </View>
  );
};

export const SeekerJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <Text className="text-label text-xs font-normal">
        Pickup by : {get(job, 'recyler.name')}
      </Text>
      <TouchableOpacity
        onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}>
        <PhoneIcon />
      </TouchableOpacity>
    </View>
  );
};

export const RecyclerJobCardFooter = ({job}) => {
  return (
    <View className="bg-selectedprimary px-5 flex-row items-center rounded-b-lg justify-between h-8">
      <View className="basis-11/12">
        <Text
          className="text-label text-xs font-normal text-ellipsis"
          numberOfLines={1}>
          Contact: {get(job, 'contact_person_details.name')}
        </Text>
      </View>
      <View className="basis-1/12 justify-end items-end">
        <TouchableOpacity
          onPress={() =>
            Linking.openURL(`tel:${get(job, 'contact_person_details.phone')}`)
          }>
          <PhoneIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const AdminJobCardFooter = ({job}) => {
  return (
    <View
      className={`bg-selectedprimary px-5 h-${
        get(job, 'recyler') ? 20 : 8
      } items-center rounded-b-lg justify-around flex`}>
      <View className="flex-row flex items-center justify-between  w-full">
        <View className="basis-11/12">
          <Text className="text-label text-xs font-normal" numberOfLines={1}>
            Created by : {get(job, 'contact_person_details.name')}
          </Text>
        </View>
        <View className="basis-1/12 items-end">
          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:${get(job, 'seeker.phone')}`)}>
            <PhoneIcon />
          </TouchableOpacity>
        </View>
      </View>
      {get(job, 'recyler') && (
        <View className="flex-row items-center justify-between  w-full">
          <View className="basis-11/12">
            <Text className="text-label text-xs font-normal" numberOfLines={1}>
              Pickup by : {get(job, 'recyler.name')}
            </Text>
          </View>
          <View className="basis-1/12 items-end">
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(`tel:${get(job, 'seeker.phone')}`)
              }>
              <PhoneIcon />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export const Calender = ({onChangeDate, value}) => {
  const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
  const onDate = val => {
    onChangeDate(get(val, 'dateString'));
  };

  useEffect(() => {
    setCurrentDate(value);
  }, [value]);

  return (
    <CalendarProvider date={currentDate}>
      <ExpandableCalendar
        onDayPress={onDate}
        current={currentDate}
        firstDay={1}
        markingType="custom"
        theme={{
          arrowColor: COLOR_PRIMARY,
          todayTextColor: COLOR_PRIMARY,
          textSectionTitleColor: COLOR_TERTIARY_LIGHT,
          selectedDayBackgroundColor: 'transparent', // add this
          selectedDayTextColor: 'black',
        }}
        markedDates={{
          [currentDate]: {
            selected: true,
            customStyles: {
              container: {
                backgroundColor: COLOR_PRIMARY,
              },
              text: {
                color: 'white',
              },
            },
          },
        }}
      />
    </CalendarProvider>
  );
};

export const EmptyComponent = ({text, buttonText, onClick}) => {
  return (
    <View className="relative items-center h-full	space-y-4 flex-1 flex-col	p-3 	">
      <View className="justify-center items-center flex-1 ">
        <NoJobIcon />
        <Text className="text-lg text-label mt-5 text-center">{text}</Text>
      </View>
      {buttonText && (
        <View className="absolute bottom-0 p-3 flex w-full justify-end items-end ">
          <ButtonPrimary type="primary" title={buttonText} onClick={onClick} />
        </View>
      )}
    </View>
  );
};
