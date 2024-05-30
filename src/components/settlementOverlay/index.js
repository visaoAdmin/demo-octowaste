import {useState} from 'react';
import {View, Text} from 'react-native';
import Toast from 'react-native-toast-message';
import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';
import InputPrimary from '../../common/inputPrimary';
import Overlay from '../../common/overlay';
import ButtonPrimary from '../../common/buttonPrimary';
import Loader from '../../common/Loader';
import JobValidator from '../../utilities/validators/jobsValidator';

const SettlementOverlay = ({
  settlementModal,
  toggleSettlementModal,
  loading = false,
  onSettledAmount,
  isView,
  job,
}) => {
  const [formValues, setFormValues] = useState({
    settled_amount: {
      value: undefined,
      errorMessage: null,
    },
    commission: {
      value: undefined,
      errorMessage: null,
    },
  });
  const checlvalidation = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: parseFloat(get(obj, 'value')),
      }),
    );
    let validatorObj = new JobValidator().validate(
      payload,
      'settle-amount',
      payload,
    );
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

    const jobPrice = get(job, 'price');
    const totalAmount =
      parseFloat(get(formValues, 'settled_amount.value')) +
      parseFloat(get(formValues, 'commission.value'));
    if (totalAmount !== jobPrice) {
      assign(get(formValues, 'commission'), {
        errorMessage: `Settled Amount and commission sum do not match the job price ($${get(
          job,
          'price',
        )})`,
      });
      setFormValues({...formValues});
    } else {
      onSettledAmount(payload);
    }
  };
  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;

    setFormValues({...formValues});
  };
  return (
    <Overlay
      visible={get(settlementModal, 'visible')}
      toggle={toggleSettlementModal}
      footer={
        !isView ? (
          <ButtonPrimary
            title={'Settle Amount'}
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => {
              checlvalidation();
            }}
          />
        ) : (
          <ButtonPrimary
            title={'Close'}
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => {
              toggleSettlementModal();
            }}
          />
        )
      }>
      <Toast />
      {isView ? (
        <View className="flex flex-col py-3">
          <View className="flex flex-row justify-between">
            <Text className="text-[#728197] text-xl font-semibold ">Price</Text>
            <Text className="text-[#728197] text-xl font-semibold ">
              ${get(job, 'price')}
            </Text>
          </View>
          <View className="w-full h-[1px] bg-[#728197] mt-3 opacity-60" />
          <View className="flex flex-row justify-between mt-3">
            <Text className="text-[#728197] text-lg font-medium">
              Settlement Amount
            </Text>
            <Text className="text-[#728197] text-lg font-medium">
              ${get(job, 'settled_amount')}
            </Text>
          </View>
          <View className="flex flex-row justify-between mt-3">
            <Text className="text-[#728197] text-lg font-medium">
              Commission
            </Text>
            <Text className="text-[#728197] text-lg font-medium">
              ${get(job, 'commission')}
            </Text>
          </View>
        </View>
      ) : (
        <>
          <Loader loading={loading} />
          <View className="mb-3">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              Setttled Amount
            </Text>
            <InputPrimary
              label={'Settled Amount'}
              errorMessage={get(formValues, 'settled_amount.errorMessage')}
              required={true}
              Props={{
                keyboardType: 'numeric',
                placeholder: 'Enter Price (in AUD)',
                value: get(formValues, 'settled_amount.value') || null,
                onChangeText: text => {
                  handleInput(text, 'settled_amount');
                },
              }}
            />
          </View>
          <View className="mb-3">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              Commission
            </Text>
            <InputPrimary
              label={'Commission'}
              errorMessage={get(formValues, 'commission.errorMessage')}
              Props={{
                value: get(formValues, 'commission.value') || null,
                onChangeText: text => {
                  handleInput(text, 'commission');
                },
              }}
            />
          </View>
        </>
      )}
    </Overlay>
  );
};

export default SettlementOverlay;
