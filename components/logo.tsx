import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

export function Logo() {
    return (
        <View style={styles.container}>
            {/* "rando" colore fisso */}
            <Text style={styles.rando}>rando</Text>

            {/* "MIX" con gradiente */}
            <MaskedView
                maskElement={<Text style={styles.mix}>MIX</Text>}
            >
                <LinearGradient
                    colors={['#FF4CFF', '#9B59FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                >
                    {/* Il Text qui serve solo come contenitore per la maschera */}
                    <Text style={[styles.mix, { opacity: 0 }]}>MIX</Text>
                </LinearGradient>
            </MaskedView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rando: {
        fontSize: 50,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'System',
        
    },
    mix: {
        fontSize: 50,
        fontWeight: 'bold',
        fontFamily: 'System', // stesso font speciale
    },
});
