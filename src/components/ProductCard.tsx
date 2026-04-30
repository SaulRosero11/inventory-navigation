import {
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Product } from "../types";
import { productCard } from "../styles/appStyles";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { useCart } from "../context/CartContext";

const { width } = Dimensions.get("window");

interface Props {
  product: Product;
  onPress: () => void;
}

export const ProductCard = ({ product, onPress }: Props) => {
  const { addToCart } = useCart();

  return (
    <TouchableOpacity onPress={onPress} style={productCard.card}>
      {product.discount! > 0 && (
        <View style={productCard.discountBadge}>
          <Text style={productCard.discountText}>-{product.discount!}%</Text>
        </View>
      )}

      <Image
        source={{ uri: product.image[0] }}
        style={productCard.image}
        resizeMode="cover"
      />

      <View style={productCard.infoContainer}>
        <Text style={productCard.title} numberOfLines={1}>
          {product.name}
        </Text>

        <Text style={productCard.detail} numberOfLines={2}>
          {product.detail} <Text style={productCard.seeMore}>Ver más</Text>
        </Text>

        <View style={productCard.priceRow}>
          <Text style={productCard.price}>${product.price.toFixed(2)}</Text>

          <TouchableOpacity
            style={productCard.addButton}
            onPress={() => addToCart(product)}
          >
            <FontAwesome6 name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
