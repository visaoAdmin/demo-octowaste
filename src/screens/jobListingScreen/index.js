import {useEffect, useState} from 'react';
import {View, Text, ScrollView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Chip, FAB} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import assign from 'lodash/assign';
import map from 'lodash/map';

import {COLOR_TERTIARY_LIGHT} from '../../styles/style-constants';
import {ADD_JOB_SCREEN} from '../../constants/routes';
import JobCard from '../../components/jobCard';
import Loader from '../../common/Loader';
import {getJobs} from '../../redux/actions/jobAction';
import Action from '../../common/action';
import {JOB_DETAILS_SCREEN} from '../../constants/routes';
import {jobFilters} from '../../utilities/jobs';

const FilterChip = ({selected, label}) => {
  return (
    <Chip
      mode="outlined"
      selected={selected}
      className="h-8 mx-1 justify-center items-center rounded-lg "
      showSelectedOverlay={true}
      selectedColor={COLOR_TERTIARY_LIGHT}
      rippleColor="green"
      showSelectedCheck={false}>
      {label}
    </Chip>
  );
};

const SeekerActions = ({navigation, job}) => {
  return (
    <>
      <Action title="More Info1" extraClass="mr-3 basis-1/2 " />
      <Action
        title="View details"
        extraClass="basis-1/2 "
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
          })
        }
      />
    </>
  );
};

const AdminActions = ({navigation, job}) => {
  return (
    <>
      <Action
        title="View details"
        extraClass="flex-1"
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
          })
        }
      />
    </>
  );
};

const JobListingScreen = props => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [initialLoader, setInitialLoader] = useState(true);
  const role = useSelector(state => get(state, 'user.user.role.value'));
  const [jobs, setJobs] = useState({
    data: [],
    pagination: {per_page: 3, current_page: 1},
    filter: 'all',
  });

  const fetchJobs = (page = 1, filter) => {
    const params = {
      page: page,
      limit: get(jobs, 'pagination.per_page'),
      filter: filter,
    };
    setLoading(true);
    dispatch(getJobs(params))
      .then(result => {
        assign(jobs, {
          data:
            page === 1
              ? get(result, 'data')
              : [...get(jobs, 'data', []), ...get(result, 'data')],
          pagination: get(result, 'meta.pagination'),
          filter: filter,
        });
        setJobs({...jobs});
        setLoading(false);
        if (initialLoader) {
          setInitialLoader(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onChangeFilter = val => {
    setInitialLoader(true);
    fetchJobs(1, val);
  };

  useEffect(() => {
    isFocused && fetchJobs(1, get(jobs, 'filter'));
  }, [isFocused]);

  return (
    <>
      <View className="flex flex-col bg-white">
        {initialLoader && <Loader loading={loading} />}
        <View className=" basis-1/12 bg-red px-5 justify-center">
          <Text className="text-2xl font-normal text-label">Jobs</Text>
        </View>

        <View className="basis-1/12 flex flex-row items-center pl-5">
          <ScrollView horizontal>
            {map(jobFilters, jobFilter => (
              <FilterChip
                label={get(jobFilter, 'name')}
                selected={get(jobFilter, 'value') === get(jobs, 'filter')}
                value={get(jobFilter, 'value')}
                onClick={val => onChangeFilter(val)}
              />
            ))}
          </ScrollView>
        </View>

        <View className="basis-10/12 ">
          <FlatList
            data={get(jobs, 'data')}
            className="px-5"
            contentContainerStyle={{paddingBottom: 10}}
            renderItem={({item}) => (
              <JobCard
                job={item}
                navigation={props.navigation}
                actions={
                  role === 1 ? (
                    <AdminActions navigation={props.navigation} job={item} />
                  ) : (
                    <SeekerActions navigation={props.navigation} job={item} />
                  )
                }
              />
            )}
            keyExtractor={item => get(item, 'id')}
            onEndReachedThreshold={0.3}
            onEndReached={() => {
              if (
                get(jobs, 'pagination.current_page') <
                get(jobs, 'pagination.total_pages')
              ) {
                fetchJobs(
                  get(jobs, 'pagination.current_page') + 1,
                  get(jobs, 'filter'),
                );
              }
            }}
            ListFooterComponent={
              loading && !isEmpty(get(jobs, 'data')) ? (
                <View className="h-20 bg-white">
                  <Loader loading={loading} />
                </View>
              ) : null
            }
          />
        </View>
      </View>
      <FAB
        icon="plus"
        style={{
          position: 'absolute',
          margin: 16,
          right: 0,
          bottom: 0,
        }}
        className="bg-backgroundprimary"
        onPress={() =>
          props.navigation.navigate(ADD_JOB_SCREEN, {
            navigation: props.navigation,
          })
        }
      />
    </>
  );
};

export default JobListingScreen;
