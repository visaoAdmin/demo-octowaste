import {useCallback, useEffect, useState} from 'react';
import {View, Text, ScrollView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FAB} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import assign from 'lodash/assign';
import map from 'lodash/map';
import omit from 'lodash/omit';

import {ADD_JOB_SCREEN} from '../../constants/routes';
import JobCard from '../../components/jobCard';
import Loader from '../../common/Loader';
import {getJobs} from '../../redux/actions/jobAction';
import Action from '../../common/action';
import {JOB_DETAILS_SCREEN} from '../../constants/routes';
import {jobFilters, recyclerJobFilters} from '../../utilities/jobs';
import MenuPrimary from '../../common/menuPrimary';
import JobIcon from '../../../assets/common/users.svg';
import RecyclerActions from '../../components/recyclerActions';
import FilterChip from '../../common/filterChip';

const EmptyJobList = () => {
  return (
    <View className="justify-center items-center h-full flex-1">
      <JobIcon />
      <Text className="text-xl text-textprimary">No Active job available </Text>
      <Text>Your job will be appear here </Text>
    </View>
  );
};

const SeekerActions = ({navigation, job}) => {
  const moreItems = [
    {
      key: '1',
      label: (
        <View>
          <Text>Delete</Text>
        </View>
      ),
      value: 'delete',
    },
  ];
  return (
    <>
      <Action
        title="View details"
        extraClass="mr-3 flex-1"
        onClick={() =>
          navigation.navigate(JOB_DETAILS_SCREEN, {
            navigation: navigation,
            jobId: get(job, 'id'),
          })
        }
      />

      <View className="flex-1" style={{zIndex: 1000}}>
        <MenuPrimary
          label={
            <View
              className={` border border-primary rounded-3xl h-8 justify-center items-center`}>
              <Text className="text-primary">More Options</Text>
            </View>
          }
          menuItems={moreItems}
          onSelectValue={val => console.log('check menu value-->', val)}
        />
      </View>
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
  const filters = role === 3 ? recyclerJobFilters : jobFilters;
  const [jobs, setJobs] = useState({
    data: [],
    pagination: {per_page: 3, current_page: 1},
    filter: 'all',
  });

  const fetchJobs = (page = 1, filter) => {
    let params = {
      page: page,
      limit: get(jobs, 'pagination.per_page'),
      [role === 3 ? 'status' : 'state']: filter,
    };
    if (filter === 'all') {
      params = omit(params, ['status', 'state']);
    }

    setLoading(true);
    dispatch(getJobs(params))
      .then(result => {
        assign(jobs, {
          data:
            page === 1 && get(jobs,'filter')!==filter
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

  const getActions = (role, item) => {
    switch (role) {
      case 1:
        return <AdminActions navigation={props.navigation} job={item} />;
      case 2:
        return <SeekerActions navigation={props.navigation} job={item} />;
      case 3:
        return (
          <RecyclerActions
            navigation={props.navigation}
            job={item}
            onRefresh={onRefresh}
            setLoading={setLoading}
          />
        );
    }
  };

  const onChangeFilter = val => {
    setInitialLoader(true);
    assign(jobs,{
      data : []
    })
    fetchJobs(1, val);
  };

  const onRefresh = useCallback(() => {
    assign(jobs,{
      data : []
    })
    fetchJobs(1, get(jobs, 'filter'));
  }, [get(jobs, 'filter')]);

  useEffect(() => {
    isFocused && onRefresh();
  }, [isFocused]);

  return (
    <>
      <View className="flex flex-col bg-white">
        {initialLoader && <Loader loading={loading} />}
        <View className=" basis-1/12 bg-red px-5 justify-center">
          <Text className="text-2xl font-normal text-label">Jobs</Text>
        </View>

        <View className="basis-1/12 flex flex-row items-center pl-5">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {map(filters, jobFilter => (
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
          {get(jobs, 'data', []).length > 0 ? (
            <FlatList
              data={get(jobs, 'data')}
              className="px-5"
              contentContainerStyle={{paddingBottom: 10}}
              renderItem={({item}) => (
                <JobCard
                  job={item}
                  navigation={props.navigation}
                  actions={getActions(role, item)}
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
          ) : (
            <EmptyJobList />
          )}
        </View>
      </View>
      {role === 2 && (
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
      )}
    </>
  );
};

export default JobListingScreen;
