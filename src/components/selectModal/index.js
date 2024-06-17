import {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, SafeAreaView} from 'react-native';
import {Searchbar} from 'react-native-paper';
import get from 'lodash/get';
import includes from 'lodash/includes';
import filter from 'lodash/filter';
import {EmptyComponent} from '../basic';

const SelectModal = ({toggleSelectModal, onSelect, placeholder, data=[], emptyMessage}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(data);
  const onSearch = val => {
    setFilteredData(
      filter(data, searchData =>
        includes(get(searchData, 'name').toLowerCase(), val.toLowerCase()),
      ),
    );
    setSearchQuery(val);
  };

  const onSelectItem = item => {
    setSearchQuery(get(item, 'name'));
    setFilteredData([]);
    onSelect(item);
    toggleSelectModal();
  };

  return (
    <SafeAreaView className="flex h-full bg-white py-5">
      <Searchbar
        theme={{colors: {primary: 'white'}}}
        style={{backgroundColor: '#F6F8FB'}}
        icon={'arrow-left'}
        onIconPress={() => toggleSelectModal()}
        mode="bar"
        placeholder={placeholder}
        onChangeText={val => onSearch(val)}
        value={searchQuery}
      />
      <View className="flex h-full ">
          <FlatList
            contentContainerStyle={{paddingBottom: 40}}
            data={filteredData}
            renderItem={({item, index}) => (
              <TouchableOpacity
                key={index}
                className="p-3 border-b border-tertiaryLight "
                onPress={() => onSelectItem(item)}>
                <Text>{get(item, 'name')}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={item => item.id}
          />
        

        {data.length === 0 && (
          <View className="h-full">
            <EmptyComponent text={emptyMessage? emptyMessage : "No data found"}  />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default SelectModal;
