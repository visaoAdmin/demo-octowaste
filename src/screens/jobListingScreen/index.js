import {View, Text, ScrollView, FlatList} from 'react-native';
import {Chip, FAB} from 'react-native-paper';
import {COLOR_TERTIARY_LIGHT} from '../../styles/style-constants';
import {ADD_JOB_SCREEN} from '../../constants/routes';
import JobCard from '../../components/jobCard';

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

const JobListingScreen = props => {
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
        className="bg-backgroundprimary"
        onPress={() => props.navigation.navigate(ADD_JOB_SCREEN)}
      />
    </>
  );
};

export default JobListingScreen;
