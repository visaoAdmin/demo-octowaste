import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import assign from 'lodash/assign';
import map from 'lodash/map';

import {FlatList, View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/AntDesign';
import JobEntitySection from '../../job/jobEntitySection';
import {COLOR_PRIMARY} from '../../../styles/style-constants';
import AddItem from '../../forms/job/addItem';
import Loader from '../../../common/Loader';
import Overlay from '../../../common/overlay';

import {getJobsConfig} from '../../../redux/actions/jobAction';

const JobItemDetails = ({jobItems}) => {
  const dispatch = useDispatch();

  const [itemModal, setItemModal] = useState({
    visible: false,
    edit: true,
    data: {},
  });
  const [loading, setLoading] = useState(false);
  const [jobConfig, setJobConfig] = useState({
    itemType: [],
    weightUnits: [],
    dimensionsUnits: [],
  });

  const toggleModal = (data = {}) => {
    assign(itemModal, {
      visible: !get(itemModal, 'visible'),
      edit: true,
      data: data,
    });
    setItemModal({...itemModal});
  };

  const renderJobItems = useCallback(
    (item, index) => {
      return (
        <View className="py-1">
          <View className="flex-row">
            <View className="basis-3/5 px-4 py-2 space-y-1">
              <View className="flex-row space-x-3 ">
                <Text className="text-tertiaryLight text-sm">
                  {get(item, 'type')}
                </Text>
                <Text>|</Text>
                <Text className="text-tertiaryLight text-sm">
                  {get(item, 'brand')}
                </Text>
              </View>
              <View>
                <Text className="text-tertiaryLight text-xs">
                  {get(item, 'qty')} items
                </Text>
              </View>
            </View>

            <TouchableOpacity
              className="basis-2/5 flex-row items-center justify-center space-x-3"
              onPress={() => toggleModal(item)}>
              <Icon
                name="eye"
                size={24}
                onPress={() => {}}
                color={COLOR_PRIMARY}
              />
              <Text className="text-primary">View Details</Text>
            </TouchableOpacity>
          </View>
          {index + 1 < jobItems.length && (
            <View className="border  border-selectedprimary" />
          )}
        </View>
      );
    },
    [jobItems.length, itemModal],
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
          brands : map(get(result, 'brands'), (item, key) => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
            key: key,
          })),
          categories : map(get(result, 'categories'), (item, key) => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
            key: key,
          })),
          packageTypes : map(get(result, 'packaging_types'), (item, key) => ({
            ...item,
            label: get(item, 'name'),
            value: get(item, 'name'),
            key: key,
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
    <>
    <Loader loading={loading} />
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
      </JobEntitySection>
      {get(itemModal, 'visible') && (
        <Overlay visible={get(itemModal, 'visible')} toggle={toggleModal}>
          <AddItem
            toggleModal={toggleModal}
            label="Item details"
            jobConfig={jobConfig}
            onSuccess={() => {}}
            itemModal={itemModal}
            footer
            type="view"
          />
        </Overlay>
      )}
    </>
  );
};

export default JobItemDetails;
