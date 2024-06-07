import {useState} from 'react';
import {useDispatch} from 'react-redux';
import get from 'lodash/get';
import assign from 'lodash/assign';
import {Text} from 'react-native';
import Action from '../../common/action';
import {HOME_SCREEN, JOB_DETAILS_SCREEN} from '../../constants/routes';
import {showMessage} from '../../utilities/helpers';
import {
  PAYMENT_SETTLE_SUCCESS,
  RETRY_PAYMENT,
  PAYMENT_RECIEVED_SUCCESS,
} from '../../constants/messages';
import {
  paymentSettlement,
  retryPayment,
} from '../../redux/actions/paymentAction';
import SettlementOverlay from '../settlementOverlay';
import ConfirmationModal from '../../common/confirmationModal';
import Loader from '../../common/Loader';

const AdminActions = ({navigation, job, onRefresh}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const [settlementModal, setSettlementModal] = useState({
    visible: false,
    jobId: undefined,
    view: false,
  });

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: undefined,
    onOk: () => {},
    jobId: undefined,
  });

  const toggleConfirmationModal = (message, onOk, jobId) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
      jobId,
    });
    setConfirmationModal({...confirmationModal});
  };

  const toggleSettlementModal = (jobId, view) => {
    assign(settlementModal, {
      visible: !get(settlementModal, 'visible'),
      jobId,
      view,
    });
    setSettlementModal({...settlementModal});
  };

  const onSettledAmount = payload => {
    setLoading(true);
    dispatch(paymentSettlement(payload, get(settlementModal, 'jobId')))
      .then(() => {
        setLoading(false);
        toggleSettlementModal();
        showMessage(PAYMENT_SETTLE_SUCCESS);
        onRefresh();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onRetryPayment = () => {
    setLoading(true);
    dispatch(retryPayment(get(confirmationModal, 'jobId')))
      .then(() => {
        toggleConfirmationModal();
        setLoading(false);
        showMessage(PAYMENT_RECIEVED_SUCCESS);
        onRefresh();
      })
      .catch(() => {
        setLoading(false);
        toggleConfirmationModal();
      });
  };

  return (
    <>
      <Action
        title="View Details"
        extraClass="flex-1"
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
            onBack: HOME_SCREEN,
          })
        }
      />
      {get(job, 'action.show_retry_payment') && (
        <Action
          title="Retry Payment"
          extraClass="ml-3 flex-1"
          onClick={() =>
            toggleConfirmationModal(
              RETRY_PAYMENT,
              onRetryPayment,
              get(job, 'id'),
            )
          }
        />
      )}
      {get(job, 'action.show_settle_option') && (
        <Action
          title="Settle Amount"
          extraClass="ml-3 flex-1"
          onClick={() => toggleSettlementModal(get(job, 'id'), false)}
        />
      )}
      {get(job, 'action.view_settle') && (
        <Action
          title="See Settle"
          extraClass="ml-3 flex-1"
          onClick={() => toggleSettlementModal(get(job, 'id'), true)}
        />
      )}
      <SettlementOverlay
        settlementModal={settlementModal}
        toggleSettlementModal={toggleSettlementModal}
        loading={loading}
        isView={get(settlementModal, 'view')}
        onSettledAmount={onSettledAmount}
        job={job}
      />
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={confirmationModal}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow>
          <Loader loading={loading} />
          <Text>{get(confirmationModal, 'message')}</Text>
        </ConfirmationModal>
      )}
    </>
  );
};

export default AdminActions;
