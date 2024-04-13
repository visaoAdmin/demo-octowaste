import {useState} from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import get from 'lodash/get';
import BusinessDetailsForm from '../../components/forms/businessProfileForm';
import Loader from '../../common/Loader';
import {updateBusinessDetails} from '../../redux/actions/userAction';
import {HOME_SCREEN} from '../../constants/routes';
import {showMessage} from '../../utilities/helpers';
import {BUSINESS_PROFILE_UPDATED_SUCCESS} from '../../constants/messages';
import {getUserProfile} from '../../redux/actions/userAction';

const BusinessProfileScreen = ({navigation}) => {
  const organisation = useSelector(state =>
    get(state, 'user.user.organisation'),
  );
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    company_name: {value: get(organisation, 'name'), errorMessage: null},
    trade_name: {value: get(organisation, 'trade_name'), errorMessage: null},
    abn_number: {value: get(organisation, 'abn'), errorMessage: null},
    bsb_number: {value: get(organisation, 'bsb'), errorMessage: null},
    // account_number: {
    //   value: get(organisation, 'account_details'),
    //   errorMessage: null,
    // },
  });

  const onSuccess = () => {
    setLoading(true);
    dispatch(getUserProfile())
      .then(() => {
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onUpdate = payload => {
    setLoading(true);
    dispatch(updateBusinessDetails(payload))
      .then(() => {
        setLoading(false);
        showMessage(BUSINESS_PROFILE_UPDATED_SUCCESS);
        onSuccess();
        navigation.navigate(HOME_SCREEN);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <View className="bg-white">
      <Loader loading={loading} />
      <BusinessDetailsForm
        navigation={navigation}
        onUpdate={onUpdate}
        formValues={formValues}
        setFormValues={setFormValues}
      />
    </View>
  );
};

export default BusinessProfileScreen;
