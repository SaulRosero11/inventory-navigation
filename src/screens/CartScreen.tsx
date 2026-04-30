import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../context/CartContext";
import { cartScreen } from "../styles/appStyles";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { CartItem } from "../types";

export const CartScreen = () => {
  const { cart, addToCart, removeFromCart, decreaseFromCart, totalItems } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={cartScreen.itemCard}>
      <Image
        source={{ uri: item.product.image[0] }}
        style={cartScreen.itemImage}
        resizeMode="cover"
      />
      <View style={cartScreen.itemInfo}>
        <Text style={cartScreen.itemName} numberOfLines={1}>
          {item.product.name}
        </Text>
        <Text style={cartScreen.itemPrice}>
          ${item.product.price.toFixed(2)}
        </Text>
        <View style={cartScreen.quantityRow}>
          <TouchableOpacity
            style={cartScreen.qtyButton}
            onPress={() => removeFromCart(item.product.id)}
          >
            <FontAwesome6 name="trash" size={14} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              cartScreen.qtyButton,
              item.quantity === 1 && cartScreen.qtyButtonDisabled,
            ]}
            onPress={() => decreaseFromCart(item.product.id)}
            disabled={item.quantity === 1}
          >
            <FontAwesome6 name="minus" size={14} color="white" />
          </TouchableOpacity>
          <View style={cartScreen.quantityBox}>
            <Text style={cartScreen.quantityText}>{item.quantity}</Text>
          </View>
          <TouchableOpacity
            style={cartScreen.qtyButton}
            onPress={() => addToCart(item.product)}
          >
            <FontAwesome6 name="add" size={14} color="white" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={cartScreen.itemTotal}>
        ${(item.product.price * item.quantity).toFixed(2)}
      </Text>
    </View>
  );

  if (cart.length === 0) {
    return (
      <View style={cartScreen.emptyContainer}>
        <Ionicons name="cart-outline" size={80} color="#D1D5DB" />
        <Text style={cartScreen.emptyTitle}>Tu carrito está vacío</Text>
        <Text style={cartScreen.emptySubtitle}>
          Agrega productos desde el catálogo
        </Text>
      </View>
    );
  }

  return (
    <View style={cartScreen.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.product.id}
        renderItem={renderItem}
        contentContainerStyle={cartScreen.listContent}
      />
      <View style={cartScreen.footer}>
        <View style={cartScreen.footerRow}>
          <Text style={cartScreen.footerLabel}>
            {totalItems} {totalItems === 1 ? "producto" : "productos"}
          </Text>
          <Text style={cartScreen.footerTotal}>${total.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
};
