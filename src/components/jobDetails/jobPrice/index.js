import get from 'lodash/get';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import JobEntitySection from '../../job/jobEntitySection';
import {JobPriceForm} from '../../job/jobPrice';

import Loader from '../../../common/Loader';
import {updateJob} from '../../../redux/actions/jobAction';
import {showMessage} from '../../../utilities/helpers';
import {PRICE_UPDATE_SUCCESS} from '../../../constants/messages';

const JobPrice = ({job, refresh}) => {
  const price = get(job, 'price');
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  const onSavePrice = newPrice => {
    setLoading(true);
    dispatch(
      updateJob(get(job, 'id'), {
        price: newPrice,
      }),
    )
      .then(() => {
        setLoading(false);
        toggleModal();
        refresh();
        showMessage(PRICE_UPDATE_SUCCESS);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <Loader loading={loading} />
      <JobEntitySection
        label="Price (AUD)"
        isIcon={get(job, 'action.can_edit_job')}
        icon={
          <Icon name="mode-edit" size={24} onPress={() => toggleModal(true)} />
        }
        onClickIcon={() => {}}>
        <View className="p-4">
          <Text className="text-sm text-tertiaryLight">${price}</Text>
        </View>
      </JobEntitySection>
      {visible && (
        <JobPriceForm
          visible={visible}
          toggleModal={toggleModal}
          initialValue={price}
          onSubmitValue={val => {
            onSavePrice(val);
          }}
        />
      )}
    </>
  );
};

export default JobPrice;
