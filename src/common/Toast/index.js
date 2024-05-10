import Toast, {BaseToast, ErrorToast, InfoToast} from 'react-native-toast-message';

const ToastComponent = () => {
  const toastConfig = {
    success: (props) => (
      <BaseToast
        {...props}
        text1Style={{
          fontSize: 12,
        }}
        text2Style={{
          fontSize: 10,
        }}
        style={{borderLeftColor: '#04cc2f'}}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
    ),
    error: (props) => (
      <ErrorToast
        {...props}
        text1Style={{
          fontSize: 12,
        }}
        style={{borderLeftColor: '#EF6767'}}
        text2Style={{
          fontSize: 10,
        }}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
    ),
    info : (props) =>(
      <InfoToast
        {...props}
        text1Style={{
          fontSize: 12,
        }}
        style={{borderLeftColor: '#ADD8E6'}}
        text2Style={{
          fontSize: 10,
        }}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
      ),
    
  };

  return <Toast bottomOffset={10} config={toastConfig} />;
};

export default ToastComponent;
