import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        flexDirection: 'column',
        // justifyContent: 'flex-start',
        // justifyContent: 'flex-end',
        // justifyContent: 'space-around',
        justifyContent: 'space-between',
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5,
    },
    child: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
    },
});

const Glove = ({name, description, picture, rating}) => {
    return (
        <View style={{ alignItems: 'center' }}>
            <Text style={[styles.child, {backgroundColor: 'white', fontSize: 40,fontWeight: 900, color: 'navy', borderWidth: 3, borderRadius: 20, padding:5}]}>

                {name}
                <MaterialCommunityIcons name="boxing-glove" size={35} color="black" />
            </Text>
            <Text style={{ fontSize: 25, fontWeight: 'bold', color: '#CCCC00' }}>
                {rating}
                <AntDesign name="star"  size={24} color='#CCCC00' />
            </Text>
            <Image source = {picture}
                   style={{width: 300, height: 270, marginBottom: 10}}
            />
            <Text style={[styles.child,{ fontSize: 17, fontWeight: 'bold', textAlign: 'center', backgroundColor: "darkred", color: "white", padding:10}]}>
                {description}
            </Text>
        </View>
    );
};

export default Glove;