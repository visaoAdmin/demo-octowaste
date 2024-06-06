import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {View, Text} from 'react-native';
import map from 'lodash/map';
import get from 'lodash/get';
import assign from 'lodash/assign';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import JobValidator from '../../../utilities/validators/jobsValidator';
import {showMessage} from '../../../utilities/helpers';
import Loader from '../../../common/Loader';

import {
  QUOTE_CREATE_SUCCESS,
  QUOTE_UPDATE_SUCCESS,
} from '../../../constants/messages';

import {createQuote, updateQuote} from '../../../redux/actions/quoteActions';

export const QuatationForm = ({
  visible,
  toggleModal,
  jobId,
  edit,
  initialvalues,
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({
    price: {
      value: edit ? String(get(initialvalues, 'price')) : undefined,
      errorMessage: null,
    },
    description: {
      value: edit ? get(initialvalues, 'description') : undefined,
      errorMessage: null,
    },
  });

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      value,
      errorMessage:
        key === 'description' && value.length > 200
          ? 'Description should be less than 200 words'
          : null,
    });
    formValues[`${key}`] = obj;

    setFormValues({...formValues});
  };

  const onCreateQuote = payload => {
    setLoading(true);
    dispatch(createQuote({...payload, job_uuid: jobId}))
      .then(() => {
        setLoading(false);
        toggleModal();
        showMessage(QUOTE_CREATE_SUCCESS);
        onSuccess();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onUpdateQuote = payload => {
    setLoading(true);
    dispatch(
      updateQuote({...payload, job_uuid: jobId}, get(initialvalues, 'id')),
    )
      .then(() => {
        setLoading(false);
        toggleModal();
        showMessage(QUOTE_UPDATE_SUCCESS);
        onSuccess();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const checkValidation = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new JobValidator().validate(payload, 'quote', payload);
    if (get(validatorObj, 'error')) {
      map(formValues, (obj, key) => {
        formValues[`${key}`].errorMessage = null;
      });
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        formValues[`${index}`].errorMessage = message[0];
      });
      setFormValues({...formValues});
      return;
    }
    if (get(payload, 'description').length > 200) return;
    if (edit) {
      onUpdateQuote(payload);
      return;
    }
    onCreateQuote(payload);
  };

  return (
    <>
      <Loader loading={loading} />
      <Overlay
        visible={visible}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title={edit ? 'Update Quote' : 'Submit Quote'}
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => {
              checkValidation();
            }}
          />
        }>
        <View className="mb-3">
          <Text className="mb-4 text-base	font-normal text-textprimary">
            Enter Quote Price
          </Text>
          <InputPrimary
            label={'Quote Price'}
            errorMessage={get(formValues, 'price.errorMessage')}
            required={true}
            Props={{
              keyboardType: 'numeric',
              placeholder: 'Enter Price (in AUD)',
              value: get(formValues, 'price.value') || null,
              onChangeText: text => {
                handleInput(text, 'price');
              },
            }}
          />
        </View>
        <View className="mb-3">
          <Text className="mb-4 text-base	font-normal text-textprimary">
            Quote Description
          </Text>
          <InputPrimary
            label={'Description'}
            style={{height: 115}}
            required={true}
            errorMessage={get(formValues, 'description.errorMessage')}
            Props={{
              multiline: true,
              numberOfLines: 4,
              value: get(formValues, 'description.value') || null,
              onChangeText: text => {
                handleInput(text, 'description');
              },
            }}
          />
        </View>
      </Overlay>
    </>
  );
};

export default QuatationForm;
