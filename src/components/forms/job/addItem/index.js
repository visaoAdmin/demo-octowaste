import {useCallback, useState, useRef, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import get from 'lodash/get';
import assign from 'lodash/assign';
import find from 'lodash/find';
import filter from 'lodash/filter';
import map from 'lodash/map';
import pullAt from 'lodash/pullAt';
import some from 'lodash/some';
import capitalize from 'lodash/capitalize';
import Modal from 'react-native-modal';
import SelectModal from '../../../selectModal';

import InputPrimary from '../../../../common/inputPrimary';
import ButtonPrimary from '../../../../common/buttonPrimary';
import DropDownPrimary from '../../../../common/dropdownPrimary';
import {
  getDimensionUnitName,
  getWeightUnitName,
  dropdownSelect,
} from '../../../../utilities/jobs';

import MenuPrimary from '../../../../common/menuPrimary';
import {validatejobitem} from '../../../../utilities/jobs';
import {getItemPayload} from '../../../../utilities/jobs';
import {
  getitemsInitialValues,
  getSelectInputFields,
} from '../../../../utilities/jobs';
import Loader from '../../../../common/Loader';
import {getJobsConfig2} from '../../../../redux/actions/jobAction';
import {getListData} from '../../../../utilities/jobs';
import {getEmptyDataMessage} from '../../../../utilities/jobs';

const AddItem = ({
  type = 'add',
  label,
  jobConfig,
  itemModal,
  toggleModal,
  onSuccess,
  footer,
}) => {
  const dispatch = useDispatch();
  const isDisabled = type === 'view';
  const [brands, setBrands] = useState([]);

  const inputRefs = {
    brand: useRef(),
    category: useRef(),
    package_type: useRef(),
  };
  const [loading, setLoading] = useState(false);

  const [formValues, setFormValues] = useState(
    getitemsInitialValues(get(itemModal, 'edit'), {}),
  );

  const [selectModal, setSelectModal] = useState({
    visible: false,
    data: {},
    placeholder: '',
    type: null,
    emptyMessage: '',
  });

  const toggleSelectModal = (placeholder = '', type = null, data = null) => {
    const emptyMessage = getEmptyDataMessage(type, formValues);
    assign(selectModal, {
      visible: !get(selectModal, 'visible'),
      placeholder,
      data,
      type,
      emptyMessage,
    });
    setSelectModal({...selectModal});
  };

  const focusRef = {
    quantityRef: useRef(),
    weightRef: useRef(),
    widthRef: useRef(),
    lengthRef: useRef(),
    heightRef: useRef(),
    serialRef: useRef(),
  };

  const selectInputFields = useCallback(getSelectInputFields(jobConfig), []);

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, `${key}`),
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onSelectDropDownValue = (val, key) => {
    dropdownSelect(val, key, jobConfig, formValues, setFormValues);
    if (key === 'item_type') {
      fetchJobTypeConfig(val);
    }
  };

  const toggleField = key => {
    assign(get(formValues, `${key}`), {
      customField: !get(formValues, `${key}.customField`),
      errorMessage: null,
      value: undefined,
    });
    setFormValues({...formValues});
    setTimeout(() => {
      if (get(inputRefs, `${key}.current`)) {
        inputRefs[key].current.focus();
      }
    }, 0);
  };

  const onSaveItem = () => {
    const isValidationfailed = validatejobitem(formValues, setFormValues);
    if (!isValidationfailed) {
      onSuccess(getItemPayload(formValues));
    }
  };

  const fetchJobTypeConfig = (val, isInitial = false) => {
    setLoading(true);
    dispatch(getJobsConfig2({type: val}))
      .then(result => {
        setBrands(result);
        if (get(itemModal, 'edit') && isInitial) {
          const selectedBrand = find(
            result,
            brand => get(brand, 'name') === get(itemModal, 'data.brand'),
          );
          const selectedCategory = find(
            get(selectedBrand, 'brand_categories'),
            category =>
              get(category, 'name') === get(itemModal, 'data.category'),
          );
          setFormValues(
            getitemsInitialValues(get(itemModal, 'edit'), {
              ...get(itemModal, 'data'),
              brandCustomField: !!!selectedBrand,
              categoryCustomField: !!!selectedCategory,
              packageCustomField: !some(get(jobConfig, 'packageTypes'), {
                name: get(itemModal, 'data.packaging_type'),
              }),
            }),
          );
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    get(itemModal, 'edit') &&
      fetchJobTypeConfig(get(itemModal, 'data.type'), true);
  }, []);

  return (
    <>
      <Loader loading={loading} />
      <View className="mb-4">
        <Text className="text-label text-lg">{label}</Text>
      </View>
      <View className="space-y-3  ">
        <View style={{zIndex: 999}}>
          <TouchableOpacity
            onPress={() => {
              toggleSelectModal(
                'Search Type',
                'item_type',
                get(jobConfig, 'itemType', []),
              );
            }}>
            <View pointerEvents="none">
              <InputPrimary
                Props={{
                  value: get(formValues, 'item_type.value')
                    ? get(formValues, 'item_type.name')
                    : null,
                }}
                required={true}
                disabled={isDisabled}
                label={'Select Type'}
                errorMessage={
                  get(formValues, `item_type.errorMessage`, null) || null
                }
              />
            </View>
          </TouchableOpacity>
        </View>
        {map(selectInputFields, (fields, index) =>
          get(formValues, `${get(fields, 'name')}.customField`) ? (
            <InputPrimary
              key={index}
              label={get(fields, 'label')}
              errorMessage={get(
                formValues,
                `${get(fields, 'name')}.errorMessage`,
                null,
              )}
              toggleField={() => toggleField(get(fields, 'name'))}
              required={true}
              Props={{
                ref: inputRefs[get(fields, 'name')],
                placeholder: get(fields, 'label'),
                disabled: isDisabled,
                value: get(formValues, `${get(fields, 'name')}.value`, null),
                onChangeText: text => {
                  onSelectDropDownValue(capitalize(text), get(fields, 'name'));
                },
              }}
            />
          ) : (
            <View>
              <TouchableOpacity
                onPress={() => {
                  toggleSelectModal(
                    get(fields, 'searchPlaceholder'),
                    get(fields, 'name'),
                    getListData(fields, brands, formValues),
                  );
                }}>
                <View pointerEvents="none">
                  <InputPrimary
                    Props={{
                      value: get(formValues, `${get(fields, 'name')}.value`)
                        ? get(formValues, `${get(fields, 'name')}.value`)
                        : null,
                    }}
                    required={true}
                    disabled={isDisabled}
                    label={get(fields, 'placeholder')}
                    errorMessage={
                      get(
                        formValues,
                        `${get(fields, 'name')}.errorMessage`,
                        null,
                      ) || null
                    }
                  />
                </View>
              </TouchableOpacity>
              <View className=" justify-end items-end flex">
                {toggleField && !isDisabled && (
                  <TouchableOpacity
                    onPress={() => toggleField(get(fields, 'name'))}>
                    <Text className="text-green-900 text-sm underline">
                      Add custom
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            // <View style={{zIndex: 100 - index + 1}}>
            //   <DropDownPrimary
            //     list={get(fields, 'list', [])}
            //     label={get(fields, 'placeholder')}
            //     value={get(formValues, `${get(fields, 'name')}.value`)}
            //     onSelectValue={val =>
            //       onSelectDropDownValue(val, get(fields, 'name'))
            //     }
            //     required={true}
            //     disabled={isDisabled}
            //     errorMessage={get(
            //       formValues,
            //       `${get(fields, 'name')}.errorMessage`,
            //       null,
            //     )}
            //     toggleField={() => toggleField(get(fields, 'name'))}
            //   />
            // </View>
          ),
        )}

        <InputPrimary
          label={'Quantity'}
          errorMessage={get(formValues, 'quantity.errorMessage', null)}
          required={true}
          edit={!isDisabled}
          Props={{
            returnKeyType: 'done',
            placeholder: 'Quantity of items',
            keyboardType: 'numeric',
            value: get(formValues, 'quantity.value', '').toString(),
            onChangeText: text => {
              handleInput(text, 'quantity');
            },
            onSubmitEditing: () => get(focusRef, 'weightRef').current.focus(),
          }}
        />
        <View className="flex-row space-x-4 items-center">
          <Text className="text-sm font-normal text-label">
            Package weight :
          </Text>
          <View className="flex-row space-x-2 items-center">
            <Text className="text-sm font-normal text-label">
              {getWeightUnitName(
                get(jobConfig, 'weightUnits'),
                get(formValues, 'weight.unit'),
              )}
            </Text>
            <MenuPrimary
              label={<Icon name="arrow-drop-down" size={40} />}
              menuItems={get(jobConfig, 'weightUnits', [])}
              onSelectValue={val => {
                assign(get(formValues, 'weight'), {
                  unit: val,
                });
                setFormValues({...formValues});
              }}
              isDisabled={isDisabled}
            />
          </View>
        </View>
        <InputPrimary
          label={'Weight'}
          errorMessage={get(formValues, 'weight.errorMessage', null)}
          required={true}
          edit={!isDisabled}
          Props={{
            keyboardType: 'numeric',
            value: String(get(formValues, 'weight.value', '')),
            onChangeText: text => {
              handleInput(text, 'weight');
            },
            returnKeyType: 'done',
            onSubmitEditing: () => get(focusRef, 'widthRef').current.focus(),
            ref: get(focusRef, 'weightRef'),
          }}
        />

        {get(formValues, 'dimension.show') && (
          <>
            <View className="flex-row space-x-4 items-center">
              <Text className="text-sm font-normal text-label">
                Package dimensions :
              </Text>
              <View className="flex-row space-x-2 items-center">
                <Text className="text-sm font-normal text-label items-center justify-center">
                  {getDimensionUnitName(
                    get(jobConfig, 'dimensionsUnits'),
                    get(formValues, 'dimension.unit'),
                  )}
                </Text>
                <MenuPrimary
                  label={<Icon name="arrow-drop-down" size={40} />}
                  menuItems={get(jobConfig, 'dimensionsUnits', [])}
                  onSelectValue={val => {
                    assign(get(formValues, 'dimension'), {
                      unit: val,
                    });
                    setFormValues({...formValues});
                  }}
                  isDisabled={isDisabled}
                />
              </View>
            </View>

            <View className="flex flex-row">
              <View className="basis-1/3 p-1">
                <InputPrimary
                  label={'Width'}
                  errorMessage={get(formValues, 'width.errorMessage', null)}
                  required={true}
                  edit={!isDisabled}
                  Props={{
                    keyboardType: 'numeric',

                    value:
                      String(
                        get(get(formValues, 'dimension.value', []), '0'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'dimension.value'), {
                        0: text,
                      });
                      handleInput(text, 'width');
                    },
                    returnKeyType: 'done',
                    onSubmitEditing: () =>
                      get(formValues, 'dimension.show') &&
                      get(focusRef, 'lengthRef').current.focus(),
                    ref: get(focusRef, 'widthRef'),
                  }}
                />
              </View>
              <View className=" basis-1/3 p-1">
                <InputPrimary
                  label={'Length'}
                  errorMessage={get(formValues, 'length.errorMessage', null)}
                  required={true}
                  edit={!isDisabled}
                  Props={{
                    keyboardType: 'numeric',
                    value:
                      String(
                        get(get(formValues, 'dimension.value', []), '1'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'dimension.value'), {
                        1: text,
                      });
                      handleInput(text, 'length');
                    },
                    returnKeyType: 'done',
                    onSubmitEditing: () =>
                      get(formValues, 'dimension.show') &&
                      get(focusRef, 'heightRef').current.focus(),
                    ref: get(focusRef, 'lengthRef'),
                  }}
                />
              </View>
              <View className=" basis-1/3 p-1">
                <InputPrimary
                  label={'Height'}
                  errorMessage={get(formValues, 'height.errorMessage', null)}
                  required={true}
                  edit={!isDisabled}
                  Props={{
                    keyboardType: 'numeric',
                    value:
                      String(
                        get(get(formValues, 'dimension.value', []), '2'),
                      ) || null,
                    onChangeText: text => {
                      assign(get(formValues, 'dimension.value'), {
                        2: text,
                      });
                      handleInput(text, 'height');
                    },
                    returnKeyType: 'done',
                    onSubmitEditing: () =>
                      get(formValues, 'serial_number.show') &&
                      get(focusRef, 'serialRef').current.focus(),
                    ref: get(focusRef, 'heightRef'),
                  }}
                />
              </View>
            </View>
            <View></View>
          </>
        )}

        {get(formValues, 'serial_number.show') && (
          <>
            {map(
              get(formValues, 'serial_number.value', []),
              (serial, index) => (
                <View className="flex flex-row ">
                  <View className="basis-5/6  ">
                    <InputPrimary
                      label={'Serial No.'}
                      errorMessage={
                        get(formValues, 'serial_number.errorMessage') || null
                      }
                      textLimit={30}
                      edit={!isDisabled}
                      Props={{
                        key: index,

                        value:
                          get(
                            get(formValues, 'serial_number.value', []),
                            index,
                          ) || null,
                        onChangeText: text => {
                          assign(get(formValues, 'serial_number.value'), {
                            [index]: text,
                          });
                          setFormValues({...formValues});
                        },
                        ref: get(focusRef, 'serialRef'),
                      }}
                    />
                  </View>
                  {!isDisabled && (
                    <View className="basis-1/6 justify-center items-end pr-3 pb-3">
                      <TouchableOpacity
                        onPress={() => {
                          pullAt(get(formValues, 'serial_number.value'), index);
                          setFormValues({...formValues});
                        }}>
                        <EntypoIcon name="cross" size={30} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ),
            )}
            {!isDisabled && (
              <View className="px-10">
                <ButtonPrimary
                  title="+ Add panel number"
                  disabled={isDisabled}
                  type="secondary"
                  onClick={() => {
                    get(formValues, 'serial_number.value').push('');
                    setFormValues({...formValues});
                  }}
                />
              </View>
            )}
          </>
        )}
      </View>
      {footer && (
        <View className="h-20 bottom-0 w-full justify-center items-center px-4 border-t-2 mt-2 border-selectedprimary">
          <ButtonPrimary
            title={type === 'add' ? 'Save' : 'Close'}
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={type === 'add' ? onSaveItem : toggleModal}
          />
        </View>
      )}
      {get(selectModal, 'visible') && (
        <Modal
          isVisible={get(selectModal, 'visible')}
          animationIn="slideInRight"
          animationOut="slideOutRight"
          className="p-0 m-0">
          <SelectModal
            toggleSelectModal={toggleSelectModal}
            onSelect={selectedValue => {
              onSelectDropDownValue(
                get(selectModal, 'type') === 'item_type'
                  ? get(selectedValue, 'value')
                  : get(selectedValue, 'name'),
                get(selectModal, 'type'),
              );
            }}
            data={get(selectModal, 'data')}
            placeholder={get(selectModal, 'placeholder')}
            selectModal={selectModal}
            emptyMessage={get(selectModal, 'emptyMessage')}
          />
        </Modal>
      )}
    </>
  );
};

export default AddItem;
