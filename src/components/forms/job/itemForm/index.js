import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';

import get from 'lodash/get';
import assign from 'lodash/assign';
import find from 'lodash/find';
import map from 'lodash/map';
import pullAt from 'lodash/pullAt';

import Overlay from '../../../../common/overlay';
import InputPrimary from '../../../../common/inputPrimary';
import ButtonPrimary from '../../../../common/buttonPrimary';
import DropDownPrimary from '../../../../common/dropdownPrimary';
import PlusIcon from '../../../../../assets/icons/common/plus.svg';

import MenuPrimary from '../../../../common/menuPrimary';
import {getJobsConfig} from '../../../../redux/actions/jobAction';
import Loader from '../../../../common/Loader';

const AddItem = ({
  formValues,
  setFormValues,
  toggleModal,
  onSaveItem,
  type = 'add',
  label,
}) => {
  const dispatch = useDispatch();
  const isDisabled = type === 'view';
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

  const [loading, setLoading] = useState(false);
  const [jobConfig, setJobConfig] = useState({
    itemType: [],
    weightUnits: [],
    dimensionsUnits: [],
  });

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
        value: ['', '', ''],
      });
    }
    setFormValues({...formValues});
  };

  useEffect(() => {
    fetchJobsConfig();
  }, []);

  return (
    <Overlay
      visible={get(formValues, 'visible')}
      toggle={toggleModal}
      footer={
        <ButtonPrimary
          title={type === 'add' ? 'Save' : 'Close'}
          type="primary"
          extraProps={{className: 'w-full'}}
          onClick={type === 'add' ? onSaveItem : toggleModal}
        />
      }>
      <Loader loading={loading} />
      <View className="mb-3">
        <Text className="text-textprimary text-lg">{label}</Text>
      </View>
      <View className="space-y-3 ">
        <View style={{zIndex: 1000}}>
          <MenuPrimary
            label={<Text>down arrow</Text>}
            menuItems={get(jobConfig, 'dimensionsUnits', [])}
            onSelectValue={val => console.log('check menu value-->', val)}
          />
        </View>
        <View style={{zIndex: 999}}>
          <DropDownPrimary
            list={get(jobConfig, 'itemType', [])}
            label={'select item type'}
            value={get(formValues, 'data.item_type.value')}
            onSelectValue={val => onSelectDropDownValue(val, 'item_type')}
            disabled={true}
          />
        </View>
        <InputPrimary
          label={'Brand'}
          errorMessage={get(formValues, 'data.brand.errorMessage') || null}
          Props={{
            disabled: isDisabled,
            value: get(formValues, 'data.brand.value') || null,
            onChangeText: text => {
              handleInput(text, 'brand');
            },
          }}
        />
        <InputPrimary
          label={'Category'}
          errorMessage={get(formValues, 'data.category.errorMessage') || null}
          Props={{
            disabled: isDisabled,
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
            disabled: isDisabled,
            value: get(formValues, 'data.package_type.value') || null,
            onChangeText: text => {
              handleInput(text, 'package_type');
            },
          }}
        />
        <InputPrimary
          label={'Quantity'}
          errorMessage={get(formValues, 'data.quantity.errorMessage') || null}
          Props={{
            disabled: isDisabled,
            keyboardType: 'numeric',
            value:
              get(formValues, 'data.quantity.value', '').toString() || null,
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
            <View style={{zIndex: 1000}}>
              <MenuPrimary
                label={<Text>down arrow</Text>}
                menuItems={get(jobConfig, 'dimensionsUnits', [])}
                onSelectValue={val => console.log('check menu value-->', val)}
              />
            </View>
          </View>
        </View>
        <InputPrimary
          label={'Weight'}
          errorMessage={get(formValues, 'data.weight.errorMessage') || null}
          Props={{
            disabled: isDisabled,
            keyboardType: 'numeric',
            value: String(get(formValues, 'data.weight.value')) || null,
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
                  onSelectValue={val => console.log('check menu value-->', val)}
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
                    disabled: isDisabled,
                    value:
                      String(
                        get(get(formValues, 'data.dimension.value', []), '0'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'data.dimension.value'), {
                        0: text,
                      });
                      handleInput(text, 'width');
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
                    disabled: isDisabled,
                    value:
                      String(
                        get(get(formValues, 'data.dimension.value', []), '1'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'data.dimension.value'), {
                        1: text,
                      });
                      handleInput(text, 'length');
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
                    disabled: isDisabled,
                    value:
                      String(
                        get(get(formValues, 'data.dimension.value', []), '2'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'data.dimension.value'), {
                        2: text,
                      });
                      handleInput(text, 'height');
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
                        get(formValues, 'data.serial_number.errorMessage') ||
                        null
                      }
                      Props={{
                        key: index,
                        disabled: isDisabled,
                        value:
                          get(
                            get(formValues, 'data.serial_number.value', []),
                            index,
                          ) || null,
                        onChangeText: text => {
                          assign(get(formValues, 'data.serial_number.value'), {
                            [index]: text,
                          });
                          setFormValues({...formValues});
                        },
                      }}
                    />
                  </View>
                  {get(formValues, 'data.serial_number.value', []).length > 0 &&
                    !isDisabled && (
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
                disabled={isDisabled}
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
  );
};

export default AddItem;
