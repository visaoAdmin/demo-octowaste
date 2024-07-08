import {useEffect, useState} from 'react';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';
import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import {Menu} from 'react-native-paper';

import Icon from 'react-native-vector-icons/AntDesign';
import FontAwesome6Icons from 'react-native-vector-icons/FontAwesome5';

import {COLOR_PRIMARY} from '../../styles/style-constants';
import Action from '../../common/action';
import {
  JOB_DETAILS_SCREEN,
  HOME_SCREEN,
  QUATATION_SCREEN,
} from '../../constants/routes';
import {deleteJob} from '../../redux/actions/jobAction';
import ConfirmationModal from '../../common/confirmationModal';
import {showMessage} from '../../utilities/helpers';
import {JOB_DELETE_SUCCESS} from '../../constants/messages';

const SeekerActions = ({
  navigation,
  job,
  setLoading,
  onRefresh,
  setInitialLoader,
}) => {
  const dispatch = useDispatch();
  const [moreItems, setMoreItems] = useState([]);
  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
    onOk: () => {},
  });
  const [menu, setMenu] = useState(false);

  const toggleMenu = () => {
    setMenu(!menu);
  };

  const toggleConfirmationModal = (message = '', onOk = () => {}) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const onDeleteJob = () => {
    toggleConfirmationModal();
    setLoading(true);
    setInitialLoader(true);
    dispatch(deleteJob(get(job, 'id')))
      .then(() => {
        onRefresh();
        showMessage(JOB_DELETE_SUCCESS);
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
        break;
      case 'viewQuotes':
        navigation.navigate(QUATATION_SCREEN, {
          jobId: get(job, 'id'),
        });
        break;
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
    }
    if (true) {
      moreItems.push({
        key: '1',
        label: (
          <View className="flex-row items-center space-x-3">
            <FontAwesome6Icons
              name="file-invoice-dollar"
              size={20}
              color={COLOR_PRIMARY}
            />
            <Text className="text-textprimary">View Quotes</Text>
          </View>
        ),
        value: 'viewQuotes',
      });
    }
    setMoreItems([...moreItems]);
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
        <View className="w-full flex-1">
          <Menu
            visible={menu}
            onDismiss={toggleMenu}
            anchor={<Action title="More Options" onClick={toggleMenu} />}>
            {map(moreItems, menuItem => (
              <Menu.Item
                style={{minWidth: 160}}
                onPress={() => {
                  onClickMenuItem(get(menuItem, 'value'));
                  toggleMenu();
                }}
                title={get(menuItem, 'label')}
              />
            ))}
          </Menu>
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
