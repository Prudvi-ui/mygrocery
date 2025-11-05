// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   SafeAreaView,
//   StatusBar,
//   TouchableOpacity,
//   Alert,
//   ActivityIndicator
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const NotificationItem = ({ item }) => (
//   <View style={styles.card}>
//     <View style={styles.iconContainer}>
//       <Icon name="bell-circle-outline" size={30} color="#00BFFF" />
//     </View>
//     <View style={styles.textContainer}>
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//         <Text style={styles.title}>{item.notificationTitle}</Text>
//         <Text style={styles.time}>{item.time}</Text>
//       </View>
//       <Text style={styles.message}>{item.message}</Text>
//     </View>
//   </View>
// );

// export default function NotificationScreen({ navigation }) {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const getNotifications = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch('http://10.0.2.2:3001/App/notifications/all-notifications');
//       if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
//       const result = await response.json();

//       console.log('Server Response:', result);

//       if (Array.isArray(result.notifications)) {
//         setNotifications(result.notifications);
//       } else {
//         Alert.alert('Error', 'Invalid response format.');
//       }
//     } catch (error) {
//       console.error('Fetch Error:', error);
//       Alert.alert('Error', 'Failed to fetch notifications.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getNotifications();
//   }, []);

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" />
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Icon name="menu-left" size={34} />
//         </TouchableOpacity>
//         <Text style={styles.headerText}>Notification</Text>
//       </View>

//       {loading ? (
//         <ActivityIndicator size="large" color="#00BFFF" style={{ marginTop: 20 }} />
//       ) : (
//         <FlatList
//           data={notifications}
//           keyExtractor={(item) => item._id}
//           renderItem={({ item }) => <NotificationItem item={item} />}
//           contentContainerStyle={styles.list}
//         />
//       )}
//     </SafeAreaView>
//   );
// }
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const NotificationItem = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.iconContainer}>
      <Icon name="bell-circle-outline" size={30} color="#00BFFF" />
    </View>
    <View style={styles.textContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.title}>{item.notificationTitle}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <Text style={styles.message}>{item.message}</Text>
    </View>
  </View>
);

export default function NotificationScreen({ navigation }) {
  const [notifications] = useState([
    {
      _id: '1',
      notificationTitle: 'Order Confirmed',
      message: 'Your order #12345 has been confirmed.',
      time: '2h ago',
    },
    {
      _id: '2',
      notificationTitle: 'Delivery Scheduled',
      message: 'Your delivery is scheduled for tomorrow.',
      time: '5h ago',
    },
    {
      _id: '3',
      notificationTitle: 'Discount Alert!',
      message: '50% off on selected products. Grab now!',
      time: '1d ago',
    },
  ]);

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <SafeAreaView>
        <StatusBar barStyle="dark-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="menu-left" size={34} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Notification</Text>
        </View>

        <FlatList
          data={notifications}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <NotificationItem item={item} />}
          contentContainerStyle={styles.list}
        />
      </SafeAreaView>
      </LinearGradient>
      );
}

      const styles = StyleSheet.create({
        container: {
        flex: 1,
      backgroundColor: '#E0F7FA',
  },
      header: {
        flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 10,
      paddingBottom: 12,
      marginTop: 15,
  },
      headerText: {
        fontSize: 18,
      fontWeight: '600',
      marginLeft: 10,
  },
      list: {
        paddingHorizontal: 16,
      paddingTop: 10,
  },
      card: {
        backgroundColor: 'white',
      borderRadius: 10,
      padding: 15,
      marginBottom: 12,
      flexDirection: 'row',
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
  },
      iconContainer: {
        marginRight: 10,
      marginTop: 3,
  },
      textContainer: {
        flex: 1,
  },
      title: {
        fontWeight: 'bold',
      fontSize: 14,
      marginBottom: 2,
  },
      message: {
        fontSize: 13,
      color: '#555',
  },
      time: {
        fontSize: 11,
      color: '#888',
      marginTop: 3,
      marginLeft: 5,
  },
});
