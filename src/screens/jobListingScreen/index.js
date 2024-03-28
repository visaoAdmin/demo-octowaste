import {View, Text, ScrollView, FlatList} from 'react-native';
import {Chip, FAB} from 'react-native-paper';
import {COLOR_TERTIARY_LIGHT} from '../../styles/style-constants';
import OvalIcon from '../../../assets/icons/common/oval.svg';
import ButtonPrimary from '../../common/buttonPrimary';
import { ADD_JOB_SCREEN } from '../../constants/routes';

const Tag = ({type}) => {
  let chipStyle = 'bg-tagAccepted';
  switch (type) {
    case 'Accepted':
      chipStyle = 'bg-tagAccepted';
      break;

    case 'Pending':
      chipStyle = 'bg-tagPending';
      break;

    case 'Completed':
      chipStyle = 'bg-tagComplete';
      break;
  }
  return (
    <View
      className={`w-24 justify-center items-center h-5  rounded ${chipStyle}`}>
      <Text className="text-xs text-label font-semibold leading-4">{type}</Text>
    </View>
  );
};

const JobCard = () => {
  return (
    <View className="border p-4 border-selectedprimary rounded-lg mt-2.5 mb-2.5 h-auto">
      <View className=" h-6 flex flex-row ">
        <View className="flex flex-row items-center basis-2/3">
          <OvalIcon />
          <Text className="text-xs text-label font-semibold">
            {' '}
            10:00-12:00 - 07/03/2024
          </Text>
        </View>
        <View className="basis-1/3 items-end">
          <Tag type="Completed" />
        </View>
      </View>

      <View className="h-32 flex flex-row py-4">
        <View className="basis-1/2 justify-between ">
          <View className=" basis-1/2 h-full justify-center">
            <Text className="text-sm font-normal">Solar Panel</Text>
            <Text className="text-xs">1 Qty</Text>
          </View>
          <View className=" basis-1/2 h-full justify-center">
            <Text className="text-sm font-normal">Solar Batteries</Text>
            <Text className="text-xs">1 Qty</Text>
          </View>
        </View>
        <View className="basis-1/2 bg-backgroundprimary justify-center items-center rounded-lg p-4">
          <Text className="text-base font-semibold text-label">50$</Text>
          <Text className="text-xs font-normal text-primary">Job price</Text>
        </View>
      </View>

      <View className="h-8 bg-red-100 flex flex-row">
        {/* <ButtonPrimary type="primary" title="infor Details" />
        <ButtonPrimary type="secondary" title="infor Details" /> */}
      </View>
    </View>
  );
};

const FilterChip = ({selected, label}) => {
  return (
    <Chip
      mode="outlined"
      selected={selected}
      className="h-8 mx-1 justify-center items-center rounded-lg "
      showSelectedOverlay={true}
      selectedColor={COLOR_TERTIARY_LIGHT}
      rippleColor="green"
      showSelectedCheck={false}>
      {label}
    </Chip>
  );
};

const JobListingScreen = (props) => {
  return (
    <>
      <View className="flex flex-col bg-white">
        <View className=" basis-1/12 bg-red px-5 justify-center">
          <Text className="text-2xl font-normal text-label">Jobs</Text>
        </View>

        <View className="basis-1/12 flex flex-row items-center pl-5">
          <ScrollView horizontal>
            <FilterChip label="All" selected={false} />
            <FilterChip label="Upcoming" selected={true} />
            <FilterChip label="Past" selected={false} />
            <FilterChip label="Unfinished" selected={false} />
          </ScrollView>
        </View>

        <View className="basis-10/12 ">
          <FlatList
            data={[1, 2, 4, 5]}
            className="px-5"
            contentContainerStyle={{paddingBottom: 10}}
            renderItem={({item}) => <JobCard item={item} />}
          />
        </View>
      </View>
      <FAB
        icon="plus"
        style={{
          position: 'absolute',
          margin: 16,
          right: 0,
          bottom: 0,
        }}
        onPress={() => props.navigation.navigate(ADD_JOB_SCREEN)}
      />
    </>
  );
};

export default JobListingScreen;
