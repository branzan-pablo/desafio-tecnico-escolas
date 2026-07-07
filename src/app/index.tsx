import { Redirect } from 'expo-router';

// The schools list is the app's entry point.
export default function Index() {
  return <Redirect href="/schools" />;
}
