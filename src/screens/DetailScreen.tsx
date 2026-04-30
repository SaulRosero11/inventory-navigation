import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/typesNavigation";
import { productDetail } from "../styles/appStyles";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "../context/CartContext";
import { RouteProp } from "@react-navigation/native";

const { width } = Dimensions.get("window");

type DetailRouteProp = RouteProp<RootStackParamList, "Detail">;

export const DetailScreen = () => {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { product } = route.params;
  const { addToCart } = useCart();

  return (
    <ScrollView style={productDetail.mainContainer} bounces={false}>
      <View style={productDetail.imageContainer}>
        <FlatList
          data={product.image}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={productDetail.sliderImage} />
          )}
        />
        {product.discount! > 0 && (
          <View style={productDetail.discountBadge}>
            <Text style={productDetail.discountText}>
              -{product.discount}% OFF
            </Text>
          </View>
        )}
      </View>

      <View style={productDetail.contentBox}>
        <View style={productDetail.headerRow}>
          <Text style={productDetail.category}>Tecnología Premium</Text>
          <View style={productDetail.ratingBox}>
            <AntDesign name="star" size={24} color="#FBBF24" />
            <Text style={productDetail.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <Text style={productDetail.title}>{product.name}</Text>

        <View style={productDetail.priceContainer}>
          <Text style={productDetail.price}>${product.price.toFixed(2)}</Text>
          {product.discount! > 0 && (
            <Text style={productDetail.oldPrice}>
              ${(product.price * (1 + product.discount! / 100)).toFixed(2)}
            </Text>
          )}
        </View>

        <Text style={productDetail.sectionTitle}>Descripción</Text>
        <Text style={productDetail.description}>{product.detail}</Text>

        <View style={productDetail.footer}>
          <TouchableOpacity
            style={productDetail.cartButton}
            onPress={() => addToCart(product)}
          >
            <Ionicons name="cart-outline" size={24} color="white" />
            <Text style={productDetail.cartButtonText}>Añadir al carrito</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={productDetail.back}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-outline" size={22} color="#4F46E5" />
            <Text style={productDetail.backButtonText}>Volver al catálogo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
