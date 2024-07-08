import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {View} from 'react-native';
import get from 'lodash/get';
import assign from 'lodash/assign';
import ChangePasswordForm from '../../components/forms/changePasswordForm';
import Loader from '../../common/Loader';

import {changePassword} from '../../redux/actions/authAction';
import {HOME_SCREEN} from '../../constants/routes';
import {showMessage} from '../../utilities/helpers';
import {PASSWORD_UPDATE_SUCCESS} from '../../constants/messages';

const PasswordScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    current_password: {value: undefined, errorMessage: null, secureText: true},
    new_password: {value: undefined, errorMessage: null, secureText: true},
    confirm_password: {value: undefined, errorMessage: null, secureText: true},
  });

  const updatePassword = payload => {
    setLoading(true);
    dispatch(changePassword(payload))
      .then(() => {
        setLoading(false);
        showMessage(PASSWORD_UPDATE_SUCCESS);
        navigation.navigate(HOME_SCREEN);
      })
      .catch(error => {
        if (get(error, 'message')) {
          assign(get(formValues, 'current_password'), {
            errorMessage: get(error, 'message'),
          });
          setFormValues({...formValues});
        }
        setLoading(false);
      });
  };
  return (
    <View className="bg-white">
      <Loader loading={loading} />
      <ChangePasswordForm
        navigation={navigation}
        updatePassword={updatePassword}
        formValues={formValues}
        setFormValues={setFormValues}
      />
    </View>
  );
};

export default PasswordScreen;
