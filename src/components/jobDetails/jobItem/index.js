import {useCallback, useState} from 'react';
import {FlatList, View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/AntDesign';
import JobEntitySection from '../../job/jobEntitySection';
import {COLOR_PRIMARY} from '../../../styles/style-constants';
import {getitemsInitialValues} from '../../../utilities/jobs';
import AddItem from '../../forms/job/itemForm';
import assign from 'lodash/assign';

const JobItemDetails = ({jobItems}) => {
  const [formValues, setFormValues] = useState({
    data: {},
    visible: false,
    edit: false,
  });

  const onViewDetails = item => {
    setFormValues({
      data: getitemsInitialValues(true, item),
      visible: true,
      edit: true,
    });
  };

  const toggleModal = () => {
    assign(formValues, {
      data: getitemsInitialValues(false, {}),
      visible: !get(formValues, 'visible'),
    });

    setFormValues({...formValues});
  };

  const renderJobItems = useCallback(
    (item, index) => {
      return (
        <View className="py-1">
          <View className="flex-row">
            <View className="basis-3/5 px-4 py-2 ">
              <View className="flex-row space-x-3 ">
                <Text className="text-tertiaryLight">{get(item, 'type')}</Text>
                <Text className="text-tertiaryLight">{get(item, 'brand')}</Text>
              </View>
              <View>
                <Text className="text-tertiaryLight">{get(item, 'qty')}</Text>
              </View>
            </View>

            <View className="basis-2/5 flex-row items-center justify-center space-x-3">
              <Icon
                name="eye"
                size={24}
                onPress={() => {}}
                color={COLOR_PRIMARY}
              />
              <TouchableOpacity onPress={() => onViewDetails(item)}>
                <Text className="text-primary">View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
          {index + 1 < jobItems.length && (
            <View className="border  border-selectedprimary" />
          )}
        </View>
      );
    },
    [jobItems.length],
  );

  return (
    <JobEntitySection label="Items" isIcon={false}>
      {jobItems.length > 0 ? (
        <FlatList
          data={jobItems}
          renderItem={({item, index}) => renderJobItems(item, index)}
          keyExtractor={item => item.id}
        />
      ) : (
        <View className="p-5">
          <Text>Add items</Text>
        </View>
      )}
      <AddItem
        formValues={formValues}
        setFormValues={setFormValues}
        toggleModal={toggleModal}
        type="view"
        label="Item details"
      />
    </JobEntitySection>
  );
};

export default JobItemDetails;
