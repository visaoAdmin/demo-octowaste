import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import assign from 'lodash/assign';
import map from 'lodash/map';

import {FlatList, View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/AntDesign';
import JobEntitySection from '../../job/jobEntitySection';
import {COLOR_PRIMARY} from '../../../styles/style-constants';
import {getitemsInitialValues} from '../../../utilities/jobs';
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
              <TouchableOpacity onPress={() => toggleModal(item)}>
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
    [jobItems.length,itemModal],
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
            lable="Item details"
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
