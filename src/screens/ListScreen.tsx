import { FlatList, View } from "react-native";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { StackScreenProps } from "@react-navigation/stack";
import {
  RootStackParamList,
  RootTabParamList,
} from "../navigation/typesNavigation";
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

type PropsHome = CompositeScreenProps<
  BottomTabScreenProps<RootTabParamList>,
  StackScreenProps<RootStackParamList>
>;

export const ListScreen = ({ navigation }: PropsHome) => {
  return (
    <View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 10,
          marginTop: 10,
        }}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("Detail", { product: item })}
          />
        )}
      />
    </View>
  );
};
