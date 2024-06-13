import {View, Text, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import {StatusTag} from '../../common/statustags';
import QuatationActions from '../quatationActions';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Popover from 'react-native-popover-view';
import {JOB_DETAILS_SCREEN} from '../../constants/routes';
import {COLOR_PRIMARY} from '../../styles/style-constants';

const QuatationCard = ({
  quote,
  isSeeker,
  setLoading,
  jobId,
  toggleQuatationModal,
  getQuotes,
  navigation,
  job,
  fetchJobDetails
}) => {
  return (
    <View className="">
      <View
        className={`border border-selectedprimary rounded-t-lg ${
          get(quote, 'comments') ? 'rounded-bl-lg' : 'rounded-b-lg'
        } p-3 mt-2.5 flex flex-col`}>
        <View className="space-y-2">
          <View className="items-center flex flex-row  justify-between ">
            <View className="flex flex-row space-x-5">
              <View className="flex flex-row items-center  ">
                <Text className="text-base text-label font-semibold">
                  ${get(quote, 'price')}
                </Text>
              </View>
              {!isSeeker && get(quote, 'status.value') === 0 && (
                <Icon
                  name="edit"
                  size={17}
                  onPress={() => toggleQuatationModal(quote, true)}
                  style={{color: COLOR_PRIMARY}}
                />
              )}
            </View>
            <View className=" flex flex-row items-center space-x-5 ">
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(JOB_DETAILS_SCREEN, {
                    jobId: jobId,
                  })
                }>
                <Popover
                  from={(sourceRef, showPopover) => (
                    <TouchableOpacity
                      className=" pl-4 "
                      onLongPress={showPopover}
                      onPress={() =>
                        navigation.navigate(JOB_DETAILS_SCREEN, {
                          jobId: jobId,
                        })
                      }>
                      <Ionicons
                        name="eye"
                        size={20}
                        style={{color: COLOR_PRIMARY}}
                      />
                    </TouchableOpacity>
                  )}>
                  <View className="p-2">
                    <Text className="text-base text-black">
                      View job details
                    </Text>
                  </View>
                </Popover>
              </TouchableOpacity>
              <View>
                <StatusTag
                  value={get(quote, 'status.value')}
                  name={get(quote, 'status.name')}
                />
              </View>
            </View>
          </View>
          {/* <View>
            <Text className="text-black">{get(quote, 'description')}</Text>
          </View> */}
          {isSeeker &&
            get(quote, 'status.value') === 0 &&
            get(job, 'status.value') === 0 && (
              <View className="pt-5">
                <QuatationActions
                  quote={quote}
                  setLoading={setLoading}
                  jobId={jobId}
                  toggleQuatationModal={toggleQuatationModal}
                  getQuotes={getQuotes}
                  onSuccess={fetchJobDetails}
                />
              </View>
            )}
        </View>
      </View>
      {get(quote, 'comments') && (
        <View className="bg-selectedprimary ml-5 p-2 border border-selectedprimary rounded-b-lg">
          <Text>{get(quote, 'comments')}</Text>
        </View>
      )}
    </View>
  );
};

export default QuatationCard;
