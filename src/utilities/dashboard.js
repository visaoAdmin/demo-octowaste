const adminArr = [
  {
    label: 'Total Jobs',
    key: 'total_jobs',
    prefix: '',
    type : "admin"
  },
  {
    label: 'Total Users',
    key: 'total_users',
    prefix: '',
    type : "admin"
  },
  {
    label: 'Total Active User',
    key: 'total_active_users',
    prefix: '',
    type : "admin"
  },
  {
    label: 'Total Sales',
    key: 'total_sales',
    prefix: '$',
    type : "admin"
  },
];

const seekerArr = [
  {
    label: 'Completed jobs',
    key: 'total_completed_jobs',
    prefix: '',
    type : "seeker"
  },
  {
    label: 'Spending',
    key: 'total_spending',
    prefix: '$',
    type : "seeker"
  },

  {
    label: 'Jobs Created',
    key: 'total_jobs',
    prefix: '',
    type : "seeker"
  },
  {
    label: 'Accpted Jobs',
    key: 'total_ongoing_jobs',
    prefix: '',
    type : "seeker"
  },
];

const recyclerArr = [
  {
    label: 'Total Completed jobs',
    key: 'total_completed_jobs',
    prefix: '',
    type : "recycler"
  },
  {
    label: 'Total Earnings',
    key: 'total_earnings',
    prefix: '$',
    type : "recycler"
  },

  {
    label: 'Total Offers',
    key: 'total_active_jobs',
    prefix: '',
    type : "recycler"
  },
  {
    label: 'Total Accepted',
    key: 'total_ongoing_jobs',
    prefix: '',
    type : "recycler"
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

