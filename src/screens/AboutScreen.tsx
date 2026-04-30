import React from "react";
import { View, Text, ScrollView } from "react-native";
import { aboutScreen } from "../styles/appStyles";

export const AboutScreen = () => {
  return (
    <ScrollView style={aboutScreen.container}>
      <View style={aboutScreen.header}>
        <Text style={aboutScreen.appTitle}>Catálogo Tech v1.0</Text>
        <Text style={aboutScreen.appSubtitle}>
          App de desmotración React Native
        </Text>
      </View>

      <View style={aboutScreen.card}>
        <View style={aboutScreen.row}>
          <Text style={aboutScreen.label}>Integrante</Text>
          <Text style={aboutScreen.value}>Anthony Saul Rosero Borja</Text>
        </View>

        <View style={aboutScreen.divider} />

        <View style={aboutScreen.row}>
          <Text style={aboutScreen.label}>Carrera</Text>
          <Text style={aboutScreen.value}>Ing. Sistemas</Text>
        </View>

        <View style={aboutScreen.divider} />

        <View style={aboutScreen.row}>
          <Text style={aboutScreen.label}>Materia</Text>
          <Text style={aboutScreen.value}>Apps Móviles</Text>
        </View>
      </View>
    </ScrollView>
  );
};
