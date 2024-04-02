import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import get from 'lodash/get';
import assign from 'lodash/assign';
import pullAt from 'lodash/pullAt';
import map from 'lodash/map';

import JobEntitySection from '../jobEntitySection';
import AddItem from '../../forms/job/addItem';
import Overlay from '../../../common/overlay';
import {getJobsConfig} from '../../../redux/actions/jobAction';
import Loader from '../../../common/Loader';
import ConfirmationModal from '../../../common/confirmationModal';

const JobItem = ({job, setJob}) => {
  const dispatch = useDispatch();

  const [itemModal, setItemModal] = useState({
    visible: false,
    edit: false,
    editIndex: 0,
    data: {},
  });
  const [loading, setLoading] = useState(false);
  const [jobConfig, setJobConfig] = useState({
    itemType: [],
    weightUnits: [],
    dimensionsUnits: [],
  });

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: 'Are you sure you want to delete ?',
    index: undefined,
    onOk: () => {},
  });

  const toggleConfirmationModal = (index, onOk) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      index,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const toggleModal = (edit = false) => {
    assign(itemModal, {
      visible: !get(itemModal, 'visible'),
      edit: edit,
    });
    setItemModal({...itemModal});
  };

  const onSuccess = value => {
    if (get(itemModal, 'edit')) {
      assign(get(job, 'items.value'), {
        [get(itemModal, 'editIndex')]: value,
      });
      assign(get(job, 'items'), {
        errorMessage: null,
      });
    } else {
      assign(get(job, 'items'), {
        errorMessage: null,
      });
      job.items.value.push(value);
    }
    setJob({...job});
    toggleModal();
  };

  const onEdit = index => {
    const currentItem = get(job, 'items.value')[index];
    assign(itemModal, {
      visible: true,
      edit: true,
      editIndex: index,
      data: currentItem,
    });
    setItemModal({...itemModal});
  };

  const onDelete = () => {
    pullAt(get(job, 'items.value'), get(confirmationModal, 'index'));
    setJob({...job});
    toggleConfirmationModal();
  };

  const renderJobItems = useCallback(
    (item, index) => {
      return (
        <View className="py-1">
          <View className="flex-row">
            <View className="basis-3/4 px-4 py-2 space-y-1">
              <View className="flex-row space-x-2">
                <Text className="text-label text-sm">
                  {get(item, 'type_name')}
                </Text>
                <Text className="text-label ">|</Text>
                <Text className="text-label text-sm">{get(item, 'brand')}</Text>
              </View>

              <Text className="text-tertiaryLight text-xs">Qty : {get(item, 'qty')}</Text>
            </View>

            <View className="basis-1/4 flex-row items-center justify-center space-x-3">
              <Icon name="mode-edit" size={24} onPress={() => onEdit(index)} />
              <Icon
                name="delete-outline"
                size={24}
                onPress={() => toggleConfirmationModal(index, onDelete)}
              />
            </View>
          </View>
          {index + 1 < get(job, 'items.value').length && (
            <View className="border  border-selectedprimary" />
          )}
          {get(confirmationModal, 'visible') && (
            <ConfirmationModal
              cancelHanlder={toggleConfirmationModal}
              closeHandler={toggleConfirmationModal}
              isVisible={confirmationModal}
              onPressOk={get(confirmationModal, 'onOk')}
              footerShow>
              <Text>{get(confirmationModal, 'message')}</Text>
            </ConfirmationModal>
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
          brands: map(get(result, 'brands'), item => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
          })),
          categories: map(get(result, 'categories'), item => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
          })),
          packageTypes: map(get(result, 'packaging_types'), item => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
          })),
          weightUnits: map(get(result, 'weight_units'), (item, key) => ({
            ...item,
            key: key,
            label: get(item, 'name'),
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

  useEffect(() => {
    fetchJobsConfig();
  }, []);

  return (
    <View>
      <Loader loading={loading} />
      <JobEntitySection
        label="Items"
        onClickIcon={() => toggleModal()}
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

      {get(itemModal, 'visible') && (
        <Overlay visible={get(itemModal, 'visible')} toggle={toggleModal}>
          <AddItem
            toggleModal={toggleModal}
            label="Add item details"
            jobConfig={jobConfig}
            onSuccess={onSuccess}
            itemModal={itemModal}
            footer
          />
        </Overlay>
      )}
    </View>
  );
};

export default JobItem;
