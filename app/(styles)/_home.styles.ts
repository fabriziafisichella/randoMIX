import { Dimensions, StyleSheet } from 'react-native';

const { height, width } = Dimensions.get('window');

export const homeStyles = StyleSheet.create({
    externalContainer: {
        flex: 1,
        overflow: "hidden"
    },
    gradient: {
        height,
        width,
        flex: 1
    }
})