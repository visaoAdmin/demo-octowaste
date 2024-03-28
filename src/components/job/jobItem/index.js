import {useCallback, useEffect, useState} from 'react';
import { useDispatch } from 'react-redux';
import {View, Text, FlatList, ScrollView} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import DropDownPrimary from '../../../common/dropdownPrimary';
import PlusIcon from '../../../../assets/icons/common/plus.svg';

import {getitemsInitialValues} from '../../../utilities/jobs';

import Icon from 'react-native-vector-icons/MaterialIcons';





const JobItem = ({job, setJob}) => {
  const dispatch = useDispatch()
  const [formValues, setFormValues] = useState({
    data: getitemsInitialValues(false, {}),
    visible: false,
    edit: false,
  });
  const [loading, setLoading] = useState(false)
  const [jobConfig, setJobConfig] = useState(null)

  const toggleModal = () => {
    assign(formValues, {
      data: {},
      visible: !get(formValues, 'visible'),
    });
    setFormValues({...formValues});
  };

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      value,
      errorMessage: null,
    });
    get(formValues, 'data')[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onSaveItem = () => {
    const validationSuccess = true; // check validation here
    if (validationSuccess) {
      let payload = {};
      map(get(formValues, 'data'), (obj, key) =>
        assign(payload, {
          [`${key}`]: get(obj, 'value'),
        }),
      );
      job.items.value.push(payload);

      assign(formValues, {
        visible: false,
      });
      setJob({...job});
    }
  };

  const onEdit = index => {
    const currentItem = get(job, 'items.value')[index];
    assign(formValues, {
      data: getitemsInitialValues(true, currentItem),
      visible: true,
      edit: true,
    });
    setFormValues(formValues);
  };
  const items = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ];

  const renderJobItems = useCallback(
    (item, index) => {
      return (
        <View className="py-1">
          <View className="flex-row">
            <View className="basis-3/4 px-4 py-2">
              <Text className="text-tertiaryLight">
                {get(item, 'item_type')}
                {get(item, 'brand')}
              </Text>
              <Text className="text-tertiaryLight">
                {get(item, 'quantity')}
              </Text>
            </View>

            <View className="basis-1/4 flex-row items-center justify-center space-x-3">
              <Icon name="mode-edit" size={24} onPress={() => onEdit(index)} />
              <Icon name="delete-outline" size={24} />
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

  // const fetchJobsConfig=()=>{
  //   setLoading(true);
  //   dispatch(getUserProfile())
  //     .then(result => {
  //       setJobConfig(result)
  //       setLoading(false);
  //     })
  //     .catch(() => {
  //       setLoading(false);
  //     });
  // }

  // useEffect(()=>{

  // },[])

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

      <Overlay
        visible={get(formValues, 'visible')}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={onSaveItem}
          />
        }>
        <InputPrimary
          label={'Type'}
          Props={{
            value: get(formValues, 'data.item_type.value') || null,
            onChangeText: text => {
              handleInput(text, 'item_type');
            },
          }}
        />
        <DropDownPrimary list={items} label={"select item type"} />
        {/* <DropDownPicker
          value={'apple'}
          items={[
            {label: 'Apple', value: 'apple'},
            {label: 'Banana', value: 'banana'},
          ]}
          setOpen={() => {}}
          setValue={() => {}}
          setItems={() => {}}
        /> */}
        <InputPrimary
          label={'Category'}
          Props={{
            value: get(formValues, 'data.category.value') || null,
            onChangeText: text => {
              console.log('in category-->');
              handleInput(text, 'category');
            },
          }}
        />
        <InputPrimary
          label={'Quantity'}
          Props={{
            value: get(formValues, 'data.quantity.value') || null,
            onChangeText: text => {
              handleInput(text, 'quantity');
            },
          }}
        />
        <Text className="text-sm font-normal text-label">
          Package dimensions : inches
        </Text>
        <View className="flex flex-row">
          <View className="basis-1/3 p-1">
            <InputPrimary
              label={'Width'}
              Props={{
                keyboardType: 'numeric',
                value: get(formValues, 'data.width.value') || null,
                onChangeText: text => {
                  handleInput(text, 'width');
                },
              }}
            />
          </View>
          <View className=" basis-1/3 p-1">
            <InputPrimary
              label={'Length'}
              Props={{
                keyboardType: 'numeric',
                value: get(formValues, 'data.length.value') || null,
                onChangeText: text => {
                  handleInput(text, 'length');
                },
              }}
            />
          </View>
          <View className=" basis-1/3 p-1">
            <InputPrimary
              label={'Height'}
              Props={{
                keyboardType: 'numeric',
                value: get(formValues, 'data.height.value') || null,
                onChangeText: text => {
                  handleInput(text, 'height');
                },
              }}
            />
          </View>
        </View>

        {/* <View className="flex flex-row ">
          <View className="basis-5/6  ">
            <InputPrimary
              label={'Serial No.'}
              Props={{
                value: get(formValues, 'data.serial_number.value') || null,
                onChangeText: text => {
                  handleInput(text, 'serial_number');
                },
              }}
            />
          </View>
          <View className="basis-1/6 justify-center items-end pr-3 pb-3">
            <PlusIcon width={14} height={14} />
          </View>
        </View>
        <View className="px-10">
          <ButtonPrimary title="+ Add panel number" type="secondary" />
        </View> */}
      </Overlay>
    </View>
  );
};

export default JobItem;
