import {View, Text} from 'react-native';
import {useDispatch} from 'react-redux';

import Action from '../../common/action';
import Overlay from '../../common/overlay';
import ButtonPrimary from '../../common/buttonPrimary';
import InputPrimary from '../../common/inputPrimary';
import {useState} from 'react';
import get from 'lodash/get';
import assign from 'lodash/assign';
import {rejectQuote, accpetQuote} from '../../redux/actions/quoteActions';
import {showMessage} from '../../utilities/helpers';
import {
  QUOTE_REJECTED_SUCCESS,
  QUOTE_ACCEPT_SUCCESS,
} from '../../constants/messages';
import ConfirmationModal from '../../common/confirmationModal';

const QuatationActions = ({setLoading, quote, getQuotes, onSuccess}) => {
  const dispatch = useDispatch();
  const [reason, setReason] = useState({
    value: undefined,
    errorMessage: undefined,
  });
  const [actionDrawer, setActionDrawer] = useState({
    visible: false,
    data: null,
    Status: null,
  });

  const toggleActionDrawer = (data, status) => {
    assign(actionDrawer, {
      visible: !get(actionDrawer, 'visible'),
      data,
      status,
    });
    setActionDrawer({...actionDrawer});
    setReason({
      value: undefined,
      errorMessage: undefined,
    });
  };

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: undefined,
    onOk: () => {},
    data: undefined,
  });

  const toggleConfirmationModal = (message, onOk, data) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
      data,
    });
    setConfirmationModal({...confirmationModal});
  };

  const onRejectQuote = () => {
    setLoading(true);
    dispatch(rejectQuote({}, get(confirmationModal, 'data.id')))
      .then(() => {
        toggleActionDrawer();
        showMessage(QUOTE_REJECTED_SUCCESS);
        getQuotes();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        toggleActionDrawer();
      });
  };

  const onAcceptQuote = () => {
    setLoading(true);
    dispatch(accpetQuote({}, get(confirmationModal, 'data.id')))
      .then(() => {
        toggleActionDrawer();
        showMessage(QUOTE_ACCEPT_SUCCESS);
        onSuccess();
        getQuotes();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        toggleActionDrawer();
      });
  };

  return (
    <View>
      <View className="flex flex-row space-x-5 w-full">
        <Action
          title="Reject"
          extraClass="flex-1 h-7 mr-5"
          onClick={() => {
            toggleConfirmationModal(
              'Are you sure, you want to reject ?',
              onRejectQuote,
              quote,
            );
          }}
        />
        <Action
          title="Accept"
          extraClass=" flex-1 h-7"
          onClick={() => {
            toggleConfirmationModal(
              'Are you sure, you want to accept ?',
              onAcceptQuote,
              quote,
            );
          }}
        />
      </View>
      {/* {get(actionDrawer, 'visible') && (
        <Overlay
          visible={get(actionDrawer, 'visible')}
          toggle={toggleActionDrawer}
          footer={
            <ButtonPrimary
              title={get(actionDrawer, 'status') === -1 ? 'Reject' : 'Accept'}
              type="primary"
              extraProps={{className: 'w-full'}}
              onClick={() => {
                if (get(reason, 'value', '').length === 0) {
                  assign(reason, {
                    errorMessage: `${
                      get(actionDrawer, 'status') === -1 ? 'Reason' : 'Comment'
                    } is required`,
                  });
                  setReason({...reason});
                } else if (get(reason, 'value', '').length <= 200) {
                  get(actionDrawer, 'status') === -1
                    ? onRejectQuote()
                    : onAcceptQuote();
                } else {
                  assign(reason, {
                    errorMessage: 'value should be less than 200 words',
                  });
                  setReason({...reason});
                }
              }}
            />
          }>
          <View className="mb-3">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              {get(actionDrawer, 'status') === -1 ? 'Reason' : 'Comments'}
            </Text>
            <InputPrimary
              label={get(actionDrawer, 'status') === -1 ? 'Reason' : 'Comments'}
              style={{height: 115}}
              errorMessage={get(reason, 'errorMessage')}
              required={true}
              Props={{
                placeholder: `${
                  get(actionDrawer, 'status') === -1 ? 'Reason' : 'Comments'
                }`,
                multiline: true,
                numberOfLines: 4,
                value: reason || null,
                onChangeText: text => {
                  setReason({
                    value: text,
                    errorMessage:
                      text.length > 200
                        ? 'value should be less than 200 words'
                        : undefined,
                  });
                },
              }}
            />
          </View>
        </Overlay>
      )} */}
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
    </View>
  );
};

export default QuatationActions;
