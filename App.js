import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView } from 'react-native';

export default function App() {
  const [apis, setApis] = useState([]);

  useEffect(() => {
    fetch('https://api.publicapis.org/entries')
      .then(response => response.json())
      .then(data => setApis(data.entries.slice(0, 10))); // Get first 10 entries
  }, []);
  
  return (
    <ScrollView style={{ marginTop: 50, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Public APIs</Text>
      {apis.map((api, index) => (
        <View key={index} style={{ marginVertical: 10 }}>
          <Text style={{ fontWeight: 'bold' }}>{api.API}</Text>
          <Text>{api.Description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
