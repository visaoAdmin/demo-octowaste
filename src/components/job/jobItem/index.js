import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, FlatList, ScrollView, TouchableOpacity} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import assign from 'lodash/assign';
import find from 'lodash/find';
import map from 'lodash/map';
import pullAt from 'lodash/pullAt';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import DropDownPrimary from '../../../common/dropdownPrimary';
import PlusIcon from '../../../../assets/icons/common/plus.svg';

import {getitemsInitialValues} from '../../../utilities/jobs';
import {getJobsConfig} from '../../../redux/actions/jobAction';

import Icon from 'react-native-vector-icons/MaterialIcons';
import AntIcon from 'react-native-vector-icons/AntDesign';
import MenuPrimary from '../../../common/menuPrimary';
import {validatejobitem, getItemPayload} from '../../../utilities/jobs';

import Loader from '../../../common/Loader';

const JobItem = ({job, setJob}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [formValues, setFormValues] = useState({
    data: {},
    visible: false,
    edit: false,
  });

  const [loading, setLoading] = useState(false);
  const [jobConfig, setJobConfig] = useState({
    itemType: [],
    weightUnits: [],
    dimensionsUnits: [],
  });

  const toggleModal = () => {
    assign(formValues, {
      data: getitemsInitialValues(false, {}),
      visible: !get(formValues, 'visible'),
    });

    setFormValues({...formValues});
  };

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, `data.${key}`),
      value,
      errorMessage: null,
    });
    get(formValues, 'data')[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onSaveItem = () => {
    const isValidationfailed = validatejobitem(formValues, setFormValues);
    if (!isValidationfailed) {
      const payload = getItemPayload(get(formValues, 'data'));
      if(get(formValues,'edit')){
        assign(get(job,'items.value'),{
          [get(formValues,'editIndex')] : payload
        })
      }
      else{
        job.items.value.push(payload);
      }
      setJob({...job});
      toggleModal()
    }
  };

  const onEdit = index => {
    const currentItem = get(job, 'items.value')[index];
    assign(formValues, {
      data: getitemsInitialValues(true, currentItem),
      visible: true,
      edit: true,
      editIndex : index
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
              <Icon name="delete-outline" size={24} onPress={() => {
                pullAt(get(job,'items.value'),index)
                setJob({...job})
              }} />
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

  const fetchJobsConfig = () => {
    setLoading(true);
    dispatch(getJobsConfig())
      .then(result => {
        assign(jobConfig, {
          itemType: map(get(result, 'item_types'), (item, key) => ({
            ...item,
            label: get(item, 'name'),
            key: key,
          })),
          weightUnits: map(get(result, 'weight_units'), (item, key) => ({
            ...item,
            key: key,
          })),
          dimensionsUnits: map(get(result, 'dimensions_units'), item => ({
            ...item,
            label: get(item, 'name'),
          })),
        });
        setJobConfig({...jobConfig});

        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onSelectDropDownValue = (val, key) => {
    if (key === 'item_type') {
      const selectedItemType = find(
        get(jobConfig, 'itemType'),
        item => get(item, 'value') === val,
      );
      assign(get(formValues, `data.${key}`), {
        value: val,
        name: get(selectedItemType, 'label'),
      });
      assign(get(formValues, `data.serial_number`), {
        show: get(selectedItemType, 'has_serial_number'),
        value: [''],
      });
      assign(get(formValues, `data.dimension`), {
        show: get(selectedItemType, 'has_size'),
        value: [0, 0, 0],
      });
    }
    setFormValues({...formValues});
  };

  const getDimensionUnitName = () => {
    const selectedDimension = find(
      get(jobConfig, 'dimensionsUnits'),
      unit => get(unit, 'value') === get(formValues, 'data.dimension.unit'),
    );
    return get(selectedDimension, 'name');
  };

  const getWeightUnitName = () => {
    const selectedWeight = find(
      get(jobConfig, 'weightUnits'),
      unit => get(unit, 'value') === get(formValues, 'data.weight.unit'),
    );
    return get(selectedWeight, 'name');
  };

  useEffect(() => {
    if (isFocused) {
      assign(formValues, {
        data: getitemsInitialValues(false, {}),
      });
      setFormValues({...formValues});
      fetchJobsConfig();
    }
  }, [isFocused]);

  return (
    <View>
      <Loader loading={loading} />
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
        <Overlay
          visible={get(formValues, 'visible')}
          toggle={toggleModal}
          footer={
            <ButtonPrimary
              title="Save"
              type="primary"
              extraProps={{className: 'w-full'}}
              onClick={onSaveItem}
              // onClick={() => {
              //   onSelectDropDownValue(2, 'item_type');
              // }}
            />
          }>
          <View className="space-y-3">
            <DropDownPrimary
              list={get(jobConfig, 'itemType', [])}
              label={'select item type'}
              value={get(formValues, 'data.item_type.value')}
              onSelectValue={val => onSelectDropDownValue(val, 'item_type')}
            />

            <InputPrimary
              label={'Brand'}
              errorMessage={get(formValues, 'data.brand.errorMessage') || null}
              Props={{
                value: get(formValues, 'data.brand.value') || null,
                onChangeText: text => {
                  handleInput(text, 'brand');
                },
              }}
            />
            <InputPrimary
              label={'Category'}
              errorMessage={
                get(formValues, 'data.category.errorMessage') || null
              }
              Props={{
                value: get(formValues, 'data.category.value') || null,
                onChangeText: text => {
                  handleInput(text, 'category');
                },
              }}
            />
            <InputPrimary
              label={'Package Type'}
              errorMessage={
                get(formValues, 'data.package_type.errorMessage') || null
              }
              Props={{
                value: get(formValues, 'data.package_type.value') || null,
                onChangeText: text => {
                  handleInput(text, 'package_type');
                },
              }}
            />
            <InputPrimary
              label={'Quantity'}
              errorMessage={
                get(formValues, 'data.quantity.errorMessage') || null
              }
              Props={{
                value: get(formValues, 'data.quantity.value') || null,
                onChangeText: text => {
                  handleInput(text, 'quantity');
                },
              }}
            />
            <View className="flex-row space-x-4">
              <Text className="text-sm font-normal text-label">
                Package weight :
              </Text>
              <View className="flex-row space-x-2">
                <Text className="text-sm font-normal text-label">
                  {getWeightUnitName()}
                </Text>
                <MenuPrimary
                  label={
                    // <AntIcon name="caretdown" size={20} onPress={() => {}} />
                    <Text>down arrow</Text>
                  }
                  menuItems={get(jobConfig, 'dimensionsUnits', [])}
                  onSelectValue={val => console.log('check menu value-->', val)}
                />
              </View>
            </View>
            <InputPrimary
              label={'Weight'}
              errorMessage={get(formValues, 'data.weight.errorMessage') || null}
              Props={{
                value: get(formValues, 'data.weight.value') || null,
                onChangeText: text => {
                  handleInput(text, 'weight');
                },
              }}
            />

            {get(formValues, 'data.dimension.show') && (
              <>
                <View className="flex-row space-x-4">
                  <Text className="text-sm font-normal text-label">
                    Package dimensions :
                  </Text>
                  <View className="flex-row space-x-2">
                    <Text className="text-sm font-normal text-label">
                      {getDimensionUnitName()}
                    </Text>
                    <MenuPrimary
                      label={
                        // <AntIcon name="caretdown" size={20} onPress={() => {}} />
                        <Text>down arrow</Text>
                      }
                      menuItems={get(jobConfig, 'dimensionsUnits', [])}
                      onSelectValue={val =>
                        console.log('check menu value-->', val)
                      }
                    />
                  </View>
                </View>

                <View className="flex flex-row">
                  <View className="basis-1/3 p-1">
                    <InputPrimary
                      label={'Width'}
                      errorMessage={
                        get(formValues, 'data.width.errorMessage') || null
                      }
                      Props={{
                        keyboardType: 'numeric',
                        value:
                          get(
                            get(formValues, 'data.dimension.value', []),
                            '0',
                          ) || null,
                        onChangeText: text => {
                          assign(get(formValues, 'data.dimension.value'), {
                            0: text,
                          });
                          handleInput(text, 'width');
                          // setFormValues({...formValues});
                        },
                      }}
                    />
                  </View>
                  <View className=" basis-1/3 p-1">
                    <InputPrimary
                      label={'Length'}
                      errorMessage={
                        get(formValues, 'data.length.errorMessage') || null
                      }
                      Props={{
                        keyboardType: 'numeric',
                        value:
                          get(
                            get(formValues, 'data.dimension.value', []),
                            '1',
                          ) || null,
                        onChangeText: text => {
                          assign(get(formValues, 'data.dimension.value'), {
                            1: text,
                          });
                          handleInput(text, 'length');
                          // setFormValues({...formValues});
                        },
                      }}
                    />
                  </View>
                  <View className=" basis-1/3 p-1">
                    <InputPrimary
                      label={'Height'}
                      errorMessage={
                        get(formValues, 'data.height.errorMessage') || null
                      }
                      Props={{
                        keyboardType: 'numeric',
                        value:
                          get(
                            get(formValues, 'data.dimension.value', []),
                            '2',
                          ) || null,
                        onChangeText: text => {
                          assign(get(formValues, 'data.dimension.value'), {
                            2: text,
                          });
                          handleInput(text, 'height');
                          // setFormValues({...formValues});
                        },
                      }}
                    />
                  </View>
                </View>
                <View></View>
              </>
            )}

            {get(formValues, 'data.serial_number.show') && (
              <>
                {map(
                  get(formValues, 'data.serial_number.value', []),
                  (serial, index) => (
                    <View className="flex flex-row ">
                      <View className="basis-5/6  ">
                        <InputPrimary
                          label={'Serial No.'}
                          errorMessage={
                            get(
                              formValues,
                              'data.serial_number.errorMessage',
                            ) || null
                          }
                          Props={{
                            key: index,
                            value:
                              get(
                                get(formValues, 'data.serial_number.value', []),
                                index,
                              ) || null,
                            onChangeText: text => {
                              assign(
                                get(formValues, 'data.serial_number.value'),
                                {
                                  [index]: text,
                                },
                              );
                              setFormValues({...formValues});
                            },
                          }}
                        />
                      </View>
                      {get(formValues, 'data.serial_number.value', []).length >
                        0 && (
                        <View className="basis-1/6 justify-center items-end pr-3 pb-3">
                          <TouchableOpacity
                            onPress={() => {
                              pullAt(
                                get(formValues, 'data.serial_number.value'),
                                index,
                              );
                              setFormValues({...formValues});
                            }}>
                            <PlusIcon width={14} height={14} />
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  ),
                )}
                <View className="px-10">
                  <ButtonPrimary
                    title="+ Add panel number"
                    type="secondary"
                    onClick={() => {
                      get(formValues, 'data.serial_number.value').push('');
                      setFormValues({...formValues});
                    }}
                  />
                </View>
              </>
            )}
          </View>
        </Overlay>
      )}
    </View>
  );
};

export default JobItem;
