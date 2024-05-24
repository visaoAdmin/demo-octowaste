import {View, Text} from 'react-native';
import get from 'lodash/get';
import {StatusTag} from '../../common/statustags';
import QuatationActions from '../quatationActions';
import Icon from 'react-native-vector-icons/FontAwesome5';

const QuatationCard = ({
  quote,
  isSeeker,
  setLoading,
  jobId,
  toggleQuatationModal,
  getQuotes,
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
                  size={20}
                  onPress={() => toggleQuatationModal(quote, true)}
                />
              )}
            </View>
            <View className=" items-end ">
              <StatusTag type={get(quote, 'status.name')} />
            </View>
          </View>
          <View>
            <Text className="text-black">{get(quote, 'description')}</Text>
          </View>
          {isSeeker && get(quote, 'status.value') === 0 && (
            <View className="pt-5">
              <QuatationActions
                quote={quote}
                setLoading={setLoading}
                jobId={jobId}
                toggleQuatationModal={toggleQuatationModal}
                getQuotes={getQuotes}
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
