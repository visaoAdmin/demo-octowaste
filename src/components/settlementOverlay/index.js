import {useState} from 'react';
import {View, Text} from 'react-native';
import Toast from 'react-native-toast-message';
import get from 'lodash/get';
import isNaN from 'lodash/isNaN';
import map from 'lodash/map';
import assign from 'lodash/assign';
import InputPrimary from '../../common/inputPrimary';
import Overlay from '../../common/overlay';
import ButtonPrimary from '../../common/buttonPrimary';
import Loader from '../../common/Loader';
import JobValidator from '../../utilities/validators/jobsValidator';
import ConfirmationModal from '../../common/confirmationModal';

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
      value: get(job, 'price'),
      errorMessage: null,
    },
    commission: {
      value: 0,
      errorMessage: null,
    },
  });

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: 'Are you sure you want to settle ?',
    onOk: () => {},
  });

  const toggleConfirmationModal = onOk => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const checkvalidation = () => {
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
    if (parseFloat(get(formValues, 'commission.value')) > jobPrice) {
      assign(get(formValues, 'commission'), {
        errorMessage: `Settled Amount and commission sum do not match the job price ($${get(
          job,
          'price',
        )})`,
      });
      setFormValues({...formValues});
    } else {
      toggleConfirmationModal(() => {
        onSettledAmount(payload);
        toggleConfirmationModal();
      });
    }
  };

  const handleInput = (value, key) => {
    console.log(value, '====>', isNaN(value));
    if (!value) {
      assign(formValues, {
        commission: {value: undefined, errorMessage: null},
        settled_amount: {value: get(job, 'price'), errorMessage: null},
      });
    } else {
      const val = parseFloat(value);
      const jobPrice = parseFloat(get(job, 'price'));
      assign(formValues, {
        settled_amount: {value: jobPrice - val, errorMessage: null},
        commission: {
          value: val,
          errorMessage:
            val < jobPrice ? null : "Commision can't be more than job price",
        },
      });
    }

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
              checkvalidation();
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
            <Text className="text-[#728197] text-xl font-medium ">Price</Text>
            <Text className="text-[#728197] text-xl font-medium ">
              ${get(job, 'price')}
            </Text>
          </View>
          <View className="w-full h-[1px] bg-[#728197] mt-3 opacity-60" />
          <View className="flex flex-row justify-between mt-3">
            <Text className="text-[#728197] text-lg ">Settlement Amount</Text>
            <Text className="text-[#728197] text-lg ">
              ${get(job, 'settled_amount')}
            </Text>
          </View>
          <View className="flex flex-row justify-between mt-3">
            <Text className="text-[#728197] text-lg ">Commission</Text>
            <Text className="text-[#728197] text-lg ">
              ${get(job, 'commission')}
            </Text>
          </View>
        </View>
      ) : (
        <>
        <View className="flex flex-row justify-between">
            <Text className="text-base	font-normal text-textprimary">Job Price</Text>
            <Text className="text-base	font-normal text-textprimary">${get(job,'price')}</Text>
        </View>
        <View className="w-full h-[1px] bg-[#728197] my-5 opacity-60" />
          <Loader loading={loading} />
          <View className="mb-3">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              Commission (in $)
            </Text>
            <InputPrimary
              label={'Commission'}
              errorMessage={get(formValues, 'commission.errorMessage')}
              Props={{
                placeholder: 'Commission',
                value: String(get(formValues, 'commission.value', '')) || null,
                onChangeText: text => {
                  handleInput(text, 'commission');
                },
              }}
            />
          </View>
          <View className="mb-3">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              Setttled Amount (in $)
            </Text>
            <InputPrimary
              label={'Settled Amount'}
              errorMessage={get(formValues, 'settled_amount.errorMessage')}
              required={true}
              edit={false}
              Props={{
                keyboardType: 'numeric',
                // placeholder: 'Enter Price (in AUD)',
                value: String(get(formValues, 'settled_amount.value', '')),
              }}
            />
          </View>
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
        </>
      )}
    </Overlay>
  );
};

export default SettlementOverlay;
