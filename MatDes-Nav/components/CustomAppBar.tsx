import React from 'react';
import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

interface CustomAppBarProps {
  navigation: any;
  route: any;
  options: any;
  back?: any;
}

export default function CustomAppBar({ navigation, route, options, back }: CustomAppBarProps) {
  const title = getHeaderTitle(options, route.name);

  return (
    <Appbar.Header>
      {back && <Appbar.BackAction onPress={navigation.goBack} />}
      <Appbar.Content title={title} />
    </Appbar.Header>
  );
}
