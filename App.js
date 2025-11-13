import React from 'react';
import{View, Text, ScrollView} from 'react-native';
import Glove from "./Glove";
import { StyleSheet } from 'react-native';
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

const AllGloves = () => {
    return (
        <ScrollView>
            <Text></Text>
            <Text></Text>
            <Text style={[styles.child,{backgroundColor: 'black', color: 'darkred', fontSize: 40, fontWeight:900, padding:10}]}>
                THEBOXSHOP
                <MaterialCommunityIcons name="boxing-glove" size={40} color="darkred" />
            </Text>
            <Text></Text>
            <Glove name = 'Twins' rating={'4 Stars'}
                   description = 'Renowned for their superior padding and craftsmanship, Twins gloves deliver exceptional protection and performance for striking sports.'
                   picture ={require('./img/twins.png')}
            />
            <Text></Text>
            <Text></Text>
            <Text></Text>
            <Glove name = 'Winning' rating={'5 Stars'}
                   description = 'Premium, hand-crafted gloves offering unmatched protection, support, and longevity, a top choice for professional fighters.'
                   picture ={require('./img/winning.jpg')}
            />
            <Text></Text>
            <Text></Text>
            <Text></Text>
            <Glove name = 'Fairtex' rating={'4 Stars'}
                   description = 'High-quality gloves engineered for comfort, durability, and precision, favored by fighters for intense training and competition.'
                   picture ={require('./img/fairtex.jpg')}
            />
            <Text></Text>
            <Text></Text>
            <Text></Text>
            <Glove name = 'No Boxing No Life' rating={'5 Stars'}
                   description = 'Bold, stylish gloves designed for serious boxers who live and breathe the sport, combining quality with striking aesthetics.'
                   picture ={require('./img/nbnl.jpg')}
            />
            <Text></Text>
            <Text></Text>
        </ScrollView>
    );
};

export default AllGloves;