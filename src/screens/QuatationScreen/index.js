import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import get from 'lodash/get';
import assign from 'lodash/assign';
import {useSelector} from 'react-redux';
import BackIcon from '../../../assets/common/backArrow.svg';
import Loader from '../../common/Loader';
import QuatationCard from '../../components/quatationCard';
import ButtonPrimary from '../../common/buttonPrimary';
import QuatationForm from '../../components/forms/quatationForm';
import {
  fetchSeekerQuotes,
  fetchRecyclerQuotes,
} from '../../redux/actions/quoteActions';
import {getJobsDetails} from '../../redux/actions/jobAction';
import {EmptyComponent} from '../../components/basic';

const QuatationScreen = props => {
  const {navigation} = props;
  const params = get(props, 'route.params');
  const dispatch = useDispatch();
  const [job, setJob] = useState({});
  const user = useSelector(state => get(state, 'user.user'));
  const isSeeker = get(user, 'role.value') === 2;
  const [loading, setLoading] = useState(false);
  const [quotes, setQuotes] = useState({data: []});
  const [canAdd, setCanAdd] = useState(true);
  const [isGetQuotes, setIsGetQuotes] = useState(false);

  const [quatationModal, setQuatationModal] = useState({
    visible: false,
    data: {},
    edit: false,
  });

  const toggleQuatationModal = (data = {}, edit) => {
    assign(quatationModal, {
      visible: !get(quatationModal, 'visible'),
      data,
      edit,
    });
    setQuatationModal({...quatationModal});
  };

  const getQuotes = () => {
    setLoading(true);
    dispatch(
      isSeeker
        ? fetchSeekerQuotes(get(params, 'jobId'))
        : fetchRecyclerQuotes(get(params, 'jobId')),
    )
      .then(result => {
        assign(quotes, {
          data: [...result],
        });
        setIsGetQuotes(true);
        setQuotes({...quotes});
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const fetchJobDetails = () => {
    setLoading(true);
    dispatch(getJobsDetails(get(params, 'jobId')))
      .then(result => {
        setJob(result);
        setLoading(false);
        getQuotes();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobDetails();
  }, []);

  return (
    <View className="bg-white h-full relative">
      <Loader loading={loading} />
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <View className="flex-row space-x-6 pl-4 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-tertiary">Job Quotes</Text>
        </View>
      </TouchableOpacity>
      {isGetQuotes && (
        <View className="flex flex-col h-full pb-20">
          {get(quotes, 'data').length > 0 ? (
            <FlatList
              data={get(quotes, 'data')}
              className="px-5 pb-10"
              contentContainerStyle={{paddingBottom: 160}}
              renderItem={({item, index}) => (
                <QuatationCard
                  key={index}
                  isSeeker={isSeeker}
                  quote={item}
                  setLoading={setLoading}
                  jobId={get(params, 'jobId')}
                  toggleQuatationModal={toggleQuatationModal}
                  getQuotes={getQuotes}
                  navigation={navigation}
                  job={job}
                  fetchJobDetails={fetchJobDetails}
                />
              )}
              keyExtractor={item => get(item, 'id')}
              onEndReachedThreshold={0.5}
              onEndReached={() => {}}
            />
          ) : (
            <EmptyComponent
              text="No Quote found for this job"
              buttonText={'Back'}
              onClick={() => navigation.goBack()}
            />
          )}
        </View>
      )} 
      {!isSeeker && canAdd && get(job, 'action.quote.can_add') && (
        <View
          key="bottom"
          className="absolute bottom-0 left-0 right-0 w-full p-5 bg-white">
          <ButtonPrimary
            title="Quote Again"
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => {
              toggleQuatationModal();
            }}
          />
        </View>
      )}
      {get(quatationModal, 'visible') && (
        <QuatationForm
          visible={get(quatationModal, 'visible')}
          toggleModal={toggleQuatationModal}
          navigation={props.navigation}
          jobId={get(params, 'jobId')}
          edit={get(quatationModal, 'edit')}
          initialvalues={get(quatationModal, 'data')}
          onSuccess={() => {
            getQuotes();
            setCanAdd(false);
          }}
        />
      )}
    </View>
  );
};

export default QuatationScreen;
