import {useState} from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import {List} from 'react-native-paper';
import {SegmentedButtons} from 'react-native-paper';
import {COLOR_TERTIARY_LIGHT,COLOR_TERTIARY} from '../../styles/style-constants'
import BackArrow from '../../../assets/common/backArrow.svg';
import ChevronRightArrow from '../../../assets/common/chevron_right.svg';

const Filters = [
  {
    value: 'all',
    label: 'All',
    showSelectedCheck: true,
  },
  {
    value: 'unread',
    label: 'Unread',
    showSelectedCheck: true,
  },
  {value: 'read', label: 'Read', showSelectedCheck: true},
];

const NotificationScreen = ({navigation}) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  return (
    <View className="bg-white flex flex-1">
      <View className="basis-1/12 flex-row items-center px-3">
        <TouchableOpacity onPress={()=>{
            navigation.goBack()
        }}>
        <BackArrow/>
        </TouchableOpacity>
        <Text className="ml-2 text-2xl text-label">Notification</Text>
      </View>

      <View className="basis-1/12 flex-row items-center px-3">
        <SegmentedButtons
          value={selectedFilter}
          onValueChange={setSelectedFilter}
          buttons={Filters}
        />
      </View>

      <View className="basis-10/12 flex flex-col pt-2">
        <FlatList
          data={[1,2,3,4,1,2,3,4]}
          renderItem={({item,index}) => (
            <List.Item
              title="Wednesday"
              titleStyle={style.listTitle}
              descriptionStyle={style.listDescriptiom}
              description="1 Pickup scheduled"
              className={`${index<3?'bg-backgroundprimary':'bg-white'} py-2 pl-4 pr-6`}
              right={() => <ChevronRightArrow />}
            />
          )}
        />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  listTitle: {
    fontSize: 12,
    fontWeight: 800,
    color:COLOR_TERTIARY_LIGHT
  },
  listDescriptiom: {
    fontSize: 14,
    fontWeight: 600,
    color:COLOR_TERTIARY
  },
});

export default NotificationScreen;
