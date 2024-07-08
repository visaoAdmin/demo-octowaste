import {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Text, View} from 'react-native';
import Action from '../../common/action';
import get from 'lodash/get';
import assign from 'lodash/assign';
import {
  JOB_DETAILS_SCREEN,
  HOME_SCREEN,
  QUATATION_SCREEN,
  RECYCLER_PAYMENT_SCREEN
} from '../../constants/routes';
import {markJobStarted, markJobCompleted} from '../../redux/actions/jobAction';
import Overlay from '../../common/overlay';
import ButtonPrimary from '../../common/buttonPrimary';
import SuccessIcon from '../../../assets/common/success.svg';
import SettlementOverlay from '../settlementOverlay';

const RecyclerActions = ({
  navigation,
  job,
  onRefresh,
  setLoading,
  setInitialLoader,
  toggleQuatationModal,
}) => {
  const dispatch = useDispatch();
  const user = useSelector(state=>get(state,'user.user'))

  const [confirmationModal, setConfirmationModal] = useState({
    status: 0,
    visible: false,
    heading: '',
    subHeading: '',
    onOk: () => {},
  });

  const toggleConfirmationModal = (
    status = 0,
    heading = '',
    subHeading = '',
    onOk = () => {},
  ) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      heading,
      subHeading,
      onOk,
      status,
    });
    setConfirmationModal({...confirmationModal});
  };

  const [settlementModal, setSettlementModal] = useState({
    visible: false,
  });

  const toggleSettlementModal = () => {
    assign(settlementModal, {
      visible: !get(settlementModal, 'visible'), 
    });
    setSettlementModal({...settlementModal});
  };

  const onMarkStarted = () => {
    const payload = {
      uuid: get(job, 'id'),
    };
    setInitialLoader(true);
    setLoading(true);
    dispatch(markJobStarted(payload))
      .then(() => {
        toggleConfirmationModal();
        onRefresh();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onMarkCompleted = () => {
    const payload = {
      uuid: get(job, 'id'),
    };
    setInitialLoader(true);
    setLoading(true);
    dispatch(markJobCompleted(payload))
      .then(() => {
        assign(confirmationModal, {
          heading: 'Job Completed',
          subHeading: 'The job has been marked complete.',
          status: 1,
        });
        setConfirmationModal({...confirmationModal});
        onRefresh();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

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
       {get(job, 'action.view_settle') && (
        <Action
          title="See Settle"
          extraClass="ml-3 flex-1"
          onClick={() =>
             toggleSettlementModal()}
        />
      )}
      {get(job, 'status.value') === 0 && (
        <Action
          title={get(job, 'action.quote.can_view') ? 'View Quotes' : 'Quote'}
          extraClass="flex-1"
          onClick={() => {
            if(get(user,'connected_account')){
              get(job, 'action.quote.can_view')
              ? navigation.navigate(QUATATION_SCREEN, {
                  jobId: get(job, 'id'),
                })
              : toggleQuatationModal(job);
            }
            else{
              navigation.navigate(RECYCLER_PAYMENT_SCREEN)
            }
           
          }}
        />
      )}

      {get(job, 'action.can_job_started') && (
        <Action
          title="Mark Started"
          extraClass="flex-1"
          onClick={() =>
            toggleConfirmationModal(
              0,
              'Mark as Started',
              'Are you sure, you wanted to start this job',
              onMarkStarted,
            )
          }
        />
      )}
      {get(job, 'action.can_job_marked_completed') && (
        <Action
          title="Mark Done"
          extraClass="flex-1"
          onClick={() =>
            toggleConfirmationModal(
              0,
              'Mark as Completed',
              'Mark this job as completed. This action is irreversible. ',
              onMarkCompleted,
            )
          }
        />
      )}
      {/* {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={get(confirmationModal, 'visible')}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow>
          <Text>{get(confirmationModal, 'heading')}</Text>
        </ConfirmationModal>
      )} */}
      {get(confirmationModal, 'visible') && (
        <Overlay
          visible={get(confirmationModal, 'visible')}
          toggle={toggleConfirmationModal}>
          {get(confirmationModal, 'status') === 0 ? (
            <View className="justify-center  p-5 space-y-3">
              <Text className="text-xl text-textprimary">
                {get(confirmationModal, 'heading')}
              </Text>
              <Text className="">{get(confirmationModal, 'subHeading')}</Text>
              <View className="flex-row w-full pt-5 space-x-3">
                <View className="flex-1">
                  <ButtonPrimary
                    title={'Cancel'}
                    type="secondary"
                    onClick={toggleConfirmationModal}
                  />
                </View>
                <View className="flex-1">
                  <ButtonPrimary
                    title={'Yes'}
                    type="primary"
                    onClick={get(confirmationModal, 'onOk')}
                  />
                </View>
              </View>
            </View>
          ) : (
            <View className="justify-center items-center p-5 space-y-3">
              <SuccessIcon />
              <Text className="text-xl text-textprimary">
                {get(confirmationModal, 'heading')}
              </Text>
              <Text className="text-center">
                {get(confirmationModal, 'subHeading')}
              </Text>
              <View className="flex-1 w-full pt-5">
                <ButtonPrimary
                  title={'Okay'}
                  type="primary"
                  onClick={toggleConfirmationModal}
                />
              </View>
            </View>
          )}
        </Overlay>
      )}
       <SettlementOverlay
        settlementModal={settlementModal}
        toggleSettlementModal={toggleSettlementModal}
        isView={true}
        job={job}
      />
    </>
  );
};

export default RecyclerActions;
