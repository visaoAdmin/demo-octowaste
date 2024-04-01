import {useCallback, useEffect, useState} from 'react';
import {View, Text, FlatList} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import get from 'lodash/get';
import assign from 'lodash/assign';
import pullAt from 'lodash/pullAt';

import JobEntitySection from '../jobEntitySection';
import {getitemsInitialValues} from '../../../utilities/jobs';
import {validatejobitem, getItemPayload} from '../../../utilities/jobs';
import AddItem from '../../forms/job/itemForm';

const JobItem = ({job, setJob}) => {
  const isFocused = useIsFocused();
  const [formValues, setFormValues] = useState({
    data: {},
    visible: false,
    edit: false,
    editIndex: 0,
  });

  const toggleModal = () => {
    assign(formValues, {
      data: getitemsInitialValues(false, {}),
      visible: !get(formValues, 'visible'),
    });

    setFormValues({...formValues});
  };

  const onSaveItem = () => {
    const isValidationfailed = validatejobitem(formValues, setFormValues);
    if (!isValidationfailed) {
      const payload = getItemPayload(get(formValues, 'data'));
      if (get(formValues, 'edit')) {
        assign(get(job, 'items.value'), {
          [get(formValues, 'editIndex')]: payload,
        });
      } else {
        job.items.value.push(payload);
      }
      setJob({...job});
      toggleModal();
    }
  };

  const onEdit = index => {
    const currentItem = get(job, 'items.value')[index];
    assign(formValues, {
      data: getitemsInitialValues(true, currentItem),
      visible: true,
      edit: true,
      editIndex: index,
    });
    setFormValues({...formValues});
  };

  const renderJobItems = useCallback(
    (item, index) => {
      return (
        <View className="py-1">
          <View className="flex-row">
            <View className="basis-3/4 px-4 py-2">
              <View className="flex-row space-x-3">
                <Text className="text-tertiaryLight">
                  {get(item, 'type_name')}
                </Text>
                <Text className="text-tertiaryLight">{get(item, 'brand')}</Text>
              </View>

              <Text className="text-tertiaryLight">{get(item, 'qty')}</Text>
            </View>

            <View className="basis-1/4 flex-row items-center justify-center space-x-3">
              <Icon name="mode-edit" size={24} onPress={() => onEdit(index)} />
              <Icon
                name="delete-outline"
                size={24}
                onPress={() => {
                  pullAt(get(job, 'items.value'), index);
                  setJob({...job});
                }}
              />
            </View>
          </View>
          {index + 1 < get(job, 'items.value').length && (
            <View className="border  border-selectedprimary" />
          )}
        </View>
      );
    },
    [get(job, 'items.value', []).length],
  );

  useEffect(() => {
    if (isFocused) {
      assign(formValues, {
        data: getitemsInitialValues(false, {}),
      });
      setFormValues({...formValues});
    }
  }, [isFocused]);

  return (
    <View>
      <JobEntitySection
        label="Items"
        onClickIcon={toggleModal}
        errorMessage={get(job, 'items.errorMessage')}>
        {get(job, 'items.value', []).length > 0 ? (
          <FlatList
            data={get(job, 'items.value')}
            renderItem={({item, index}) => renderJobItems(item, index)}
            keyExtractor={item => item.id}
          />
        ) : (
          <View className="p-5">
            <Text>Add items</Text>
          </View>
        )}
      </JobEntitySection>

      {get(formValues, 'visible') && (
        <AddItem
          formValues={formValues}
          setFormValues={setFormValues}
          toggleModal={toggleModal}
          onSaveItem={onSaveItem}
          lable="Add item details"
        />
      )}
    </View>
  );
};

export default JobItem;
