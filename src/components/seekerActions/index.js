import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import {COLOR_PRIMARY} from '../../styles/style-constants';
import Action from '../../common/action';
import {
  JOB_DETAILS_SCREEN,
  NOTIFICATION_SCREEN,
  HOME_SCREEN,
} from '../../constants/routes';
import MenuPrimary from '../../common/menuPrimary';
import {deleteJob} from '../../redux/actions/jobAction';
import ConfirmationModal from '../../common/confirmationModal';

import get from 'lodash/get';
import assign from 'lodash/assign';
import {useEffect, useState} from 'react';

const SeekerActions = ({navigation, job, setLoading, onRefresh}) => {
  const dispatch = useDispatch();
  const [moreItems, setMoreItems] = useState([]);
  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
    onOk: () => {},
  });

  const toggleConfirmationModal = (message = '', onOk = () => {}) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const onDeleteJob = () => {
    setLoading(true);
    dispatch(deleteJob(get(job, 'id')))
      .then(() => {
        onRefresh();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onClickMenuItem = val => {
    switch (val) {
      case 'delete':
        toggleConfirmationModal(
          'Are you sure you want to delete?',
          onDeleteJob,
        );
    }
  };

  useEffect(() => {
    if (get(job, 'action.can_delete')) {
      moreItems.push({
        key: '1',
        label: (
          <View className="flex-row items-center space-x-3">
            <Icon name="delete" size={20} color={COLOR_PRIMARY} />
            <Text className="text-textprimary">Delete</Text>
          </View>
        ),
        value: 'delete',
      });
      setMoreItems([...moreItems]);
    }
  }, []);

  return (
    <>
      {get(job, 'action.view_details') && (
        <Action
          title="View details"
          extraClass="mr-3 flex-1"
          onClick={() =>
            navigation.navigate(JOB_DETAILS_SCREEN, {
              navigation: navigation,
              jobId: get(job, 'id'),
              onBack: HOME_SCREEN,
            })
          }
        />
      )}

      {moreItems.length > 0 && (
        <View className="flex-1" style={{zIndex: 1000}}>
          <MenuPrimary
            label={
              <View
                className={` border border-primary rounded-3xl h-8 mt-2.5 justify-center items-center`}>
                <Text className="text-primary">More Options</Text>
              </View>
            }
            menuItems={moreItems}
            onSelectValue={val => onClickMenuItem(val)}
          />
        </View>
      )}
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={get(confirmationModal, 'visible')}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow>
          <Text>{get(confirmationModal, 'message')}</Text>
        </ConfirmationModal>
      )}
    </>
  );
};

export default SeekerActions;
