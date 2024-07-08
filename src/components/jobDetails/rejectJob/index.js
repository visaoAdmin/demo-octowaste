import {useState} from 'react';
import {View, Text} from 'react-native';
import {useDispatch} from 'react-redux';
import get from 'lodash/get';

import {HOME_SCREEN} from '../../../constants/routes';
import {rejectJob} from '../../../redux/actions/jobAction';
import {showMessage} from '../../../utilities/helpers';
import Overlay from '../../../common/overlay';
import ButtonPrimary from '../../../common/buttonPrimary';
import InputPrimary from '../../../common/inputPrimary';
import {JOB_REJECTED_SUCCESS} from '../../../constants/messages';

const RejectJob = ({
  setLoading,
  toggleActionModal,
  navigation,
  fetchJobDetails,
  jobId,
}) => {
  const dispatch = useDispatch();
  const [showRejectOverlay, setShowRejectOverlay] = useState(false);
  const [reason, setReason] = useState({
    value: undefined,
    errorMessage: undefined,
  });

  const toggleRejectOverlay = () => {
    setShowRejectOverlay(!showRejectOverlay);
  };

  const onRejectJob = () => {
    const payload = {
      uuid: jobId,
      reason: get(reason, 'value'),
    };
    setLoading(true);
    dispatch(rejectJob(payload))
      .then(() => {
        showMessage(JOB_REJECTED_SUCCESS);
        toggleRejectOverlay()
        toggleActionModal(
          true,
          'Job Rejected',
          'The job has been declined. You can check from the plenty of other jobs on the jobs page.',
          () => navigation.navigate(HOME_SCREEN),
          'Check Jobs',
        );
        fetchJobDetails();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onSubmit = () => {
    if (!get(reason, 'value')) {
      setReason({
        ...reason,
        errorMessage: 'please enter reason of declining...!',
      });
      return;
    }
    onRejectJob();
  };

  return (
    <>
      <ButtonPrimary
        icon="do-not-disturb-alt"
        libraryName="material"
        title={'Decline'}
        type="secondary"
        onClick={() => toggleRejectOverlay()}
      />

      {showRejectOverlay && (
        <Overlay
          visible={showRejectOverlay}
          toggle={toggleRejectOverlay}
          footer={
            <ButtonPrimary
              title="Reject"
              type="primary"
              extraProps={{className: 'w-full'}}
              onClick={() => {
                onSubmit();
              }}
            />
          }>
          <View className="mb-5">
            <Text className="mb-4 text-base	font-normal text-textprimary">
              Are you sure you want to decline the accepted offer?
            </Text>

            <InputPrimary
              label={'Reason'}
              style={{height: 115}}
              errorMessage={get(reason, 'errorMessage')}
              required={true}
              Props={{
                multiline: true,
                numberOfLines: 4,
                value: get(reason, 'value'),
                onChangeText: value => {
                  setReason({
                    value,
                    errorMessage: undefined,
                  });
                },
              }}
            />
          </View>
        </Overlay>
      )}
    </>
  );
};

export default RejectJob;
