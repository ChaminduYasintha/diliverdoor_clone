import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { removeItem, updateQuantity, selectCartItems, selectCartTotal, selectIsCartEmpty, selectCartRestaurant } from '../store/cartSlice';

const Basket = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const isCartEmpty = useSelector(selectIsCartEmpty);
  const cartRestaurant = useSelector(selectCartRestaurant);

  const handleRemoveItem = (dishId) => {
    dispatch(removeItem({ dishId }));
  };

  const handleUpdateQuantity = (dishId, quantity) => {
    if (quantity <= 0) {
      dispatch(removeItem({ dishId }));
    } else {
      dispatch(updateQuantity({ dishId, quantity }));
    }
  };

  const handleCheckout = () => {
    // Implement checkout functionality
    console.log('Proceeding to checkout...');
  };

  if (isCartEmpty) {
    return (
      <div className="bg-white rounded-lg shadow-deliveroo p-6 sticky top-24">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Your basket is empty</h3>
          <p className="text-gray-500 text-sm">
            Add some delicious dishes to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-deliveroo p-6 sticky top-24">
      {/* Basket Header */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Your basket</h3>
        {cartRestaurant.name && (
          <p className="text-sm text-gray-500 mt-1">
            {cartRestaurant.name}
          </p>
        )}
      </div>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
            {/* Item Image */}
            <div className="flex-shrink-0">
              <img
                src={item.image || `https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=60&h=60&fit=crop&crop=center`}
                alt={item.name}
                className="w-12 h-12 object-cover rounded-lg"
              />
            </div>

            {/* Item Details */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                {item.name}
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                £{item.price.toFixed(2)}
              </p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <Minus className="w-3 h-3 text-gray-600" />
              </button>
              
              <span className="text-sm font-medium text-gray-900 min-w-[1.5rem] text-center">
                {item.quantity}
              </span>
              
              <button
                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <Plus className="w-3 h-3 text-gray-600" />
              </button>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => handleRemoveItem(item.id)}
              className="flex-shrink-0 w-6 h-6 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Basket Summary */}
      <div className="border-t border-gray-200 pt-4 space-y-3">
        {/* Subtotal */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">£{cartTotal.toFixed(2)}</span>
        </div>

        {/* Delivery Fee */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Delivery fee</span>
          <span className="font-medium">£0.99</span>
        </div>

        {/* Total */}
        <div className="flex justify-between text-base font-semibold border-t border-gray-200 pt-3">
          <span>Total</span>
          <span>£{(cartTotal + 0.99).toFixed(2)}</span>
        </div>

        {/* Checkout Button */}
        <button
          onClick={handleCheckout}
          className="w-full bg-deliveroo-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-deliveroo-600 transition-colors btn-hover"
        >
          Go to checkout
        </button>

        {/* Additional Info */}
        <p className="text-xs text-gray-500 text-center">
          By placing your order, you agree to our terms and conditions
        </p>
      </div>
    </div>
  );
};

export default Basket;
