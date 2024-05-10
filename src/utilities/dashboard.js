import AddCircular from '../../assets/icons/dashboard/addCircular.svg';
import People from '../../assets/icons/dashboard/people.svg';
import PeopleOutline from '../../assets/icons/dashboard/peopleOutline.svg';
import StackedLineChart from '../../assets/icons/dashboard/stackedLineChart.svg';
import FileBlank from '../../assets/icons/dashboard/fileBlank.svg';
import CheckCircle from '../../assets/icons/dashboard/checkCircle.svg';
import Wallet from '../../assets/icons/dashboard/wallet.svg';

const adminArr = [
  {
    label: 'Total Jobs',
    key: 'total_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      state: undefined,
    },
    icon: <AddCircular />,
  },
  {
    label: 'Total Sales',
    key: 'total_sales',
    prefix: '$',
    redirect: 'Jobs',
    filter: {
      state: 'past',
    },
    icon: <StackedLineChart />,
  },
  {
    label: 'Total Users',
    key: 'total_users',
    prefix: '',
    redirect: 'Users',
    icon: <PeopleOutline />,
  },
  {
    label: 'Total Active Users',
    key: 'total_active_users',
    prefix: '',
    redirect: 'Users',
    filter: {
      status: 1,
    },
    icon: <People />,
  },
];

const seekerArr = [
  {
    label: 'Completed Jobs',
    key: 'total_completed_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      state: 'past',
    },
    icon: <CheckCircle />,
  },
  {
    label: 'Spending',
    key: 'total_spending',
    prefix: '$',
    redirect: 'Jobs',
    filter: {
      state: 'past',
    },
    icon: <Wallet />,
  },

  {
    label: 'Jobs Created',
    key: 'total_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      state: undefined,
    },
    icon: <FileBlank />,
  },
  {
    label: 'Unfinished Jobs',
    key: 'total_unfinished_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      state: 'unfinished',
    },
    icon: <AddCircular />,
  },
];

const recyclerArr = [
  {
    label: 'Total Completed Jobs',
    key: 'total_completed_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      status: 3,
    },
    icon: <CheckCircle />,
  },
  {
    label: 'Total Earnings',
    key: 'total_earnings',
    prefix: '$',
    redirect: 'Jobs',
    filter: {
      status: 3,
    },
    icon: <Wallet />,
  },

  {
    label: 'Total Offers',
    key: 'total_active_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      status: 0,
    },
    icon: <FileBlank />,
  },
  {
    label: 'Total Accepted',
    key: 'total_ongoing_jobs',
    prefix: '',
    redirect: 'Jobs',
    filter: {
      status: 1,
    },
    icon: <AddCircular />,
  },
];

export const getStatusArr = role => {
  switch (role) {
    case 1:
      return adminArr;
    case 2:
      return seekerArr;
    case 3:
      return recyclerArr;
  }
};
